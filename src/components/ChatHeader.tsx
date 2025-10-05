import React from 'react';
import { MessageCircle, MoreVertical, Trash2 } from 'lucide-react';

interface ChatHeaderProps {
  onClearMessages: () => void;
  messageCount: number;
}

const ChatHeader: React.FC<ChatHeaderProps> = ({ onClearMessages, messageCount }) => {
  const [showMenu, setShowMenu] = React.useState(false);

  return (
    <div className="flex items-center justify-between p-4 bg-white border-b">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
          <MessageCircle className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-lg font-semibold text-gray-800">Chat Assistant</h1>
          <p className="text-sm text-gray-500">
            {messageCount} message{messageCount !== 1 ? 's' : ''}
          </p>
        </div>
      </div>
      
      <div className="relative">
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <MoreVertical className="w-5 h-5 text-gray-600" />
        </button>
        
        {showMenu && (
          <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border z-10">
            <button
              onClick={() => {
                onClearMessages();
                setShowMenu(false);
              }}
              className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-50 text-red-600"
            >
              <Trash2 className="w-4 h-4" />
              Clear Messages
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatHeader;