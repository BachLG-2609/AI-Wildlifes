import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { startChatSession, sendMessage, sendMessageWithImage } from '../api/chatApi';
import { isAuthenticated, getCurrentUser } from '../api/authApi';

export default function AiChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'ai',
      text: 'Xin chào! Tôi là trợ lý AI của WildEco. Bạn có thể hỏi tôi về các loài động vật hoặc tải ảnh lên để tôi giúp bạn nhận diện chúng! 🌿',
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [sessionId, setSessionId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [sessionError, setSessionError] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  const authed = isAuthenticated();
  const currentUser = getCurrentUser();

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Tạo session khi mở chat lần đầu (chỉ khi đã đăng nhập)
  useEffect(() => {
    if (isOpen && !sessionId && authed && !sessionError) {
      setSessionError(null);
      startChatSession('Chat từ WildEco Website')
        .then((data) => {
          // Backend: { success: true, data: { session_id, user_id, session_title, ... } }
          const id = data?.data?.session_id || data?.data?.id || data?.session_id;
          if (id) {
            setSessionId(id);
            console.log('✅ Chat session created:', id);
          } else {
            console.error('❌ Không lấy được session_id:', data);
            setSessionError('Không thể khởi tạo phiên chat.');
          }
        })
        .catch((err) => {
          console.error('❌ Lỗi tạo chat session:', err);
          setSessionError('Không thể kết nối đến server. Vui lòng thử lại.');
        });
    }
  }, [isOpen, authed]);

  const handleSend = async () => {
    const text = inputText.trim();
    if (!text && !imageFile) return;
    if (!sessionId) return;

    const userMsg = {
      id: Date.now(),
      role: 'user',
      text: text || 'Nhận diện động vật trong ảnh này',
      image: imagePreview,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    const currentImage = imageFile;
    const currentImagePreview = imagePreview;
    setImageFile(null);
    setImagePreview(null);
    setIsLoading(true);

    try {
      let response;
      if (currentImage) {
        response = await sendMessageWithImage(sessionId, text, currentImage);
      } else {
        response = await sendMessage(sessionId, text);
      }

      // Backend: { success: true, data: { userMessage: {...}, assistantMessage: { message_content, ... } } }
      const aiText =
        response?.data?.assistantMessage?.message_content ||
        response?.data?.reply ||
        response?.reply ||
        'Xin lỗi, tôi không hiểu câu hỏi. Vui lòng thử lại nhé!';

      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, role: 'ai', text: aiText },
      ]);
    } catch (error) {
      console.error('❌ Lỗi gửi tin nhắn:', error?.response?.data || error.message);
      const errMsg = error?.response?.data?.message || 'Đã có lỗi xảy ra. Vui lòng thử lại sau!';
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, role: 'ai', text: errMsg },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = (ev) => setImagePreview(ev.target.result);
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Toggle: khi đóng chat, reset session để tạo mới lần sau
  const handleToggle = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end">
      {/* ─── Chat Window ─── */}
      {isOpen && (
        <div
          className="mb-4 w-80 md:w-96 bg-surface-bright rounded-3xl shadow-xl border border-outline-variant/30 overflow-hidden flex flex-col animate-fade-in"
          style={{ maxHeight: '560px' }}
        >
          {/* Header */}
          <div className="bg-primary p-4 flex justify-between items-center text-white flex-shrink-0">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined bg-white/20 p-1.5 rounded-full text-sm">smart_toy</span>
              <div>
                <span className="font-bold block text-sm">WildEco AI Guide</span>
                <span className="text-white/70 text-xs">Trợ lý nhận diện động vật</span>
              </div>
            </div>
            <button
              onClick={handleToggle}
              className="hover:bg-white/10 rounded-full p-1 transition-colors"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          {/* ─── Nếu chưa đăng nhập ─── */}
          {!authed ? (
            <div className="flex flex-col items-center justify-center p-8 flex-1 text-center gap-4 bg-surface-container-lowest">
              <span className="material-symbols-outlined text-5xl text-primary-fixed-dim">lock</span>
              <h3 className="font-bold text-on-surface" style={{ fontSize: '18px' }}>
                Đăng nhập để chat
              </h3>
              <p className="text-on-surface-variant text-sm">
                Bạn cần đăng nhập để sử dụng trợ lý AI và tính năng nhận diện động vật.
              </p>
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="bg-primary text-white px-6 py-2.5 rounded-full font-bold hover:bg-on-secondary-fixed-variant transition-colors text-sm"
              >
                Đăng nhập ngay
              </Link>
            </div>
          ) : (
            <>
              {/* ─── Messages ─── */}
              <div className="p-4 overflow-y-auto flex flex-col gap-3 bg-surface-container-lowest custom-scrollbar flex-1">
                {/* User info badge */}
                <div className="text-center">
                  <span className="bg-primary-fixed/40 text-on-surface text-xs px-3 py-1 rounded-full">
                    Xin chào, {currentUser?.fullName || currentUser?.email || 'bạn'}! 👋
                  </span>
                </div>

                {/* Session error */}
                {sessionError && (
                  <div className="bg-error-container text-on-error-container p-3 rounded-xl text-sm flex items-start gap-2">
                    <span className="material-symbols-outlined text-sm mt-0.5">error</span>
                    <span>{sessionError}</span>
                  </div>
                )}

                {/* Session loading */}
                {!sessionId && !sessionError && (
                  <div className="flex items-center gap-2 text-on-surface-variant text-sm p-2">
                    <div className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                    Đang kết nối...
                  </div>
                )}

                {/* Messages list */}
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-primary text-white rounded-tr-none'
                          : 'bg-secondary-container text-on-secondary-container rounded-tl-none'
                      }`}
                    >
                      {msg.image && (
                        <img
                          src={msg.image}
                          alt="uploaded"
                          className="rounded-lg mb-2 max-h-32 object-cover w-full"
                        />
                      )}
                      {msg.role === 'user' ? (
                        <p style={{ whiteSpace: 'pre-wrap' }}>{msg.text}</p>
                      ) : (
                        <div className="chat-markdown">
                          <ReactMarkdown>{msg.text}</ReactMarkdown>
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {/* Typing indicator */}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-secondary-container text-on-secondary-container p-3 rounded-2xl rounded-tl-none">
                      <div className="flex gap-1 items-center">
                        <div className="w-2 h-2 bg-secondary rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                        <div className="w-2 h-2 bg-secondary rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                        <div className="w-2 h-2 bg-secondary rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Image preview */}
              {imagePreview && (
                <div className="px-4 py-2 bg-surface-container border-t border-outline-variant/20 flex items-center gap-2 flex-shrink-0">
                  <img src={imagePreview} alt="preview" className="h-10 w-10 object-cover rounded-lg" />
                  <span className="text-xs text-on-surface-variant flex-1 truncate">{imageFile?.name}</span>
                  <button
                    onClick={() => { setImageFile(null); setImagePreview(null); }}
                    className="text-error p-1 rounded-full hover:bg-error-container"
                  >
                    <span className="material-symbols-outlined text-sm">close</span>
                  </button>
                </div>
              )}

              {/* Input Area */}
              <div className="p-4 border-t border-outline-variant/30 bg-surface-bright flex-shrink-0">
                <div className="flex flex-col gap-3">
                  {/* Image upload */}
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    disabled={!sessionId}
                    className="flex items-center justify-center gap-2 w-full bg-primary-fixed text-on-primary-fixed-variant py-2.5 rounded-xl font-bold hover:bg-primary-fixed-dim transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span className="material-symbols-outlined text-sm">photo_camera</span>
                    Nhận diện động vật qua ảnh
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageSelect}
                  />

                  {/* Text input */}
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      onKeyDown={handleKeyDown}
                      disabled={!sessionId || isLoading}
                      placeholder={sessionId ? 'Hỏi tôi bất cứ điều gì...' : 'Đang kết nối...'}
                      className="flex-1 bg-surface-container border-none rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-60"
                    />
                    <button
                      onClick={handleSend}
                      disabled={isLoading || !sessionId || (!inputText.trim() && !imageFile)}
                      className="bg-primary text-white p-2 rounded-full hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <span className="material-symbols-outlined">send</span>
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* ─── Toggle Bubble ─── */}
      <button
        onClick={handleToggle}
        className="w-16 h-16 bg-primary text-white rounded-full shadow-xl flex items-center justify-center hover:scale-110 transition-transform group relative"
      >
        <span className="material-symbols-outlined text-3xl group-hover:rotate-12 transition-transform">
          {isOpen ? 'close' : 'chat_bubble'}
        </span>
        {/* Badge nếu chưa login */}
        {!authed && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-error rounded-full border-2 border-white" />
        )}
      </button>
    </div>
  );
}
