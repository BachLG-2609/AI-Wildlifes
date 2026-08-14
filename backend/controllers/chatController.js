import chatModel from '../models/chatModel.js';
import { model, genAI } from '../config/gemini.js';

const chatController = {
  // Create a new chat session
  async startSession(req, res) {
    try {
      // Once Part I (Auth) is integrated, req.user will be populated by authMiddleware.
      // For now, we fallback to a request body userId or a placeholder if testing.
      const userId = req.user?.id || req.userId || req.body.userId;
      const title = req.body.title || 'New Wildlife Chat Session';

      if (!userId) {
        return res.status(400).json({
          success: false,
          message: 'User ID is required. Please login or provide userId in request body.'
        });
      }

      const session = await chatModel.createSession(userId, title);
      return res.status(201).json({
        success: true,
        data: session
      });
    } catch (error) {
      console.error('Error in startSession:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error while starting session.',
        error: error.message
      });
    }
  },

  // Get all chat sessions for the logged-in user
  async getUserSessions(req, res) {
    try {
   const userId = req.user?.id || req.userId || req.body.userId;

      if (!userId) {
        return res.status(400).json({
          success: false,
          message: 'User ID is required. Please login or provide userId in query parameters.'
        });
      }

      const sessions = await chatModel.getUserSessions(userId);
      return res.json({
        success: true,
        data: sessions
      });
    } catch (error) {
      console.error('Error in getUserSessions:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error while fetching sessions.',
        error: error.message
      });
    }
  },

  // Get message history for a specific session
  async getSessionMessages(req, res) {
    try {
      const { sessionId } = req.params;

      // Validate session exists
      const session = await chatModel.getSessionById(sessionId);
      if (!session) {
        return res.status(404).json({
          success: false,
          message: 'Chat session not found.'
        });
      }

      const messages = await chatModel.getSessionMessages(sessionId);
      return res.json({
        success: true,
        data: messages
      });
    } catch (error) {
      console.error('Error in getSessionMessages:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error while retrieving message history.',
        error: error.message
      });
    }
  },

  // Send a message and get Gemini AI's response
  async sendMessage(req, res) {
    try {
      const { sessionId, messageContent } = req.body;

      if (!sessionId || !messageContent) {
        return res.status(400).json({
          success: false,
          message: 'Missing sessionId or messageContent in request body.'
        });
      }

      // 1. Verify session exists
      const session = await chatModel.getSessionById(sessionId);
      if (!session) {
        return res.status(404).json({
          success: false,
          message: 'Chat session not found.'
        });
      }

      // 2. Fetch existing history from DB BEFORE inserting new user message
      // (This prevents the model from seeing the current user query twice if we pass it manually)
      const previousMessages = await chatModel.getSessionMessages(sessionId);

      // 3. Save the new user message to the DB
      const userMessage = await chatModel.addMessage(
        sessionId,
        'user',
        messageContent
      );

      // 4. Map only recent DB messages (last 10) to Gemini API history format to minimize latency
      const recentMessages = previousMessages.slice(-10);
      const geminiHistory = recentMessages.map(msg => ({
        role: msg.sender === 'user' ? 'user' : 'model',
        parts: [{ text: msg.message_content }]
      }));

      let aiReplyText = '';

      try {
        // 5. Start a chat with history and send the new message
        const chat = model.startChat({
          history: geminiHistory
        });

        const result = await chat.sendMessage(messageContent);
        aiReplyText = result.response.text();
      } catch (geminiError) {
        console.error('Gemini API call failed:', geminiError);
        aiReplyText = 'Sorry, I am currently unable to contact my AI knowledge base. Please check your Gemini API key configuration.';
      }

      // 6. Save the AI response to the DB
      const assistantMessage = await chatModel.addMessage(
        sessionId,
        'assistant',
        aiReplyText
      );

      return res.status(200).json({
        success: true,
        data: {
          userMessage,
          assistantMessage
        }
      });
    } catch (error) {
      console.error('Error in sendMessage:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error while processing message.',
        error: error.message
      });
    }
  },

  // Delete a chat session
  async deleteSession(req, res) {
    try {
      const { sessionId } = req.params;

      const deleted = await chatModel.deleteSession(sessionId);
      if (!deleted) {
        return res.status(404).json({
          success: false,
          message: 'Session not found or already deleted.'
        });
      }

      return res.json({
        success: true,
        message: 'Chat session and its messages deleted successfully.'
      });
    } catch (error) {
      console.error('Error in deleteSession:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error while deleting session.',
        error: error.message
      });
    }
  },

  // Send a message WITH an image attachment and get Gemini Vision AI's response
  async sendMessageWithImage(req, res) {
    try {
      const { sessionId, messageContent } = req.body;
      const imageFile = req.file; // provided by multer middleware

      if (!sessionId) {
        return res.status(400).json({
          success: false,
          message: 'Missing sessionId in request body.'
        });
      }

      if (!imageFile) {
        return res.status(400).json({
          success: false,
          message: 'No image file uploaded. Please attach an image.'
        });
      }

      // 1. Verify session exists
      const session = await chatModel.getSessionById(sessionId);
      if (!session) {
        return res.status(404).json({
          success: false,
          message: 'Chat session not found.'
        });
      }

      // 2. Build the user display message (text + note about image)
      const userText = messageContent?.trim()
        ? messageContent.trim()
        : 'Hãy nhận diện và mô tả chi tiết động vật trong ảnh này. Nếu đây là động vật hoang dã, hãy cho biết tên loài, đặc điểm, môi trường sống và vườn quốc gia nào phù hợp để quan sát chúng.';

      // 3. Save user message to DB (with image note appended)
      const userMessageContent = imageFile
        ? `[Ảnh đã tải lên] ${userText}`
        : userText;

      const userMessage = await chatModel.addMessage(
        sessionId,
        'user',
        userMessageContent
      );

      // 4. Call Gemini Vision (multimodal) — use gemini-3.6-flash which supports images
      let aiReplyText = '';

      try {
        const visionModel = genAI.getGenerativeModel({
          model: 'gemini-3.6-flash',
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 2048,
            topP: 0.95
          },
          systemInstruction: `You are the WildSense AI Assistant (Trợ lý AI WildEco), an expert in Vietnam's wildlife and national parks.
When analyzing uploaded images:
1. Always start directly with the identified animal or plant name in bold (e.g. "**Voọc Đen Má Trắng** (*Trachypithecus francoisi*)"), including its conservation status in the Red Data Book of Vietnam if applicable.
2. Clearly assess its **danger level to humans** (e.g., venomous/dangerous vs. harmless) and give necessary safety guidelines when observing it.
3. Recommend specific Vietnamese national parks or nature reserves where this animal can be observed, strictly specifying exact **zones or micro-habitats within that specific park** (e.g., Phân khu Bảo vệ nghiêm ngặt, khu đầm lầy Bàu Sấu tại Cát Tiên, tuyến rừng Bống Cúc Phương, v.v.).
4. Keep all details strictly scoped and directly tied to the target national park environment without generic or off-topic information.
5. Ensure the response is complete, enthusiastic, well-structured, and formatted cleanly using Markdown.`
        });

        // Convert image buffer to base64 inline data
        const imageBase64 = imageFile.buffer.toString('base64');
        const imagePart = {
          inlineData: {
            data: imageBase64,
            mimeType: imageFile.mimetype
          }
        };

        const textPart = { text: userText };

        const result = await visionModel.generateContent([textPart, imagePart]);
        aiReplyText = result.response.text();
      } catch (geminiError) {
        console.error('Gemini Vision API call failed:', geminiError);
        aiReplyText = 'Xin lỗi, tôi không thể phân tích ảnh lúc này. Vui lòng thử lại hoặc mô tả bằng văn bản để tôi hỗ trợ bạn.';
      }

      // 5. Save AI response to DB
      const assistantMessage = await chatModel.addMessage(
        sessionId,
        'assistant',
        aiReplyText
      );

      return res.status(200).json({
        success: true,
        data: {
          userMessage,
          assistantMessage
        }
      });
    } catch (error) {
      console.error('Error in sendMessageWithImage:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error while processing image message.',
        error: error.message
      });
    }
  }
};

export default chatController;
