import React from 'react';
import { Download, X, Smartphone } from 'lucide-react';
import { usePWA } from '../hooks/usePWA';

interface PWAPromptProps {
  onClose: () => void;
}

const PWAPrompt: React.FC<PWAPromptProps> = ({ onClose }) => {
  const { installApp } = usePWA();

  const handleInstall = async () => {
    await installApp();
    onClose();
  };

  return (
    <div className="pwa-prompt-overlay">
      <div className="pwa-prompt">
        <button className="pwa-prompt-close" onClick={onClose}>
          <X size={20} />
        </button>
        
        <div className="pwa-prompt-content">
          <div className="pwa-prompt-icon">
            <Smartphone size={48} />
          </div>
          
          <h3>Install ELearn App</h3>
          <p>
            Get the full app experience! Install ELearn on your device for:
          </p>
          
          <ul className="pwa-features">
            <li>✓ Offline access to your courses</li>
            <li>✓ Push notifications for updates</li>
            <li>✓ Faster loading times</li>
            <li>✓ Native app-like experience</li>
          </ul>
          
          <div className="pwa-prompt-actions">
            <button onClick={handleInstall} className="pwa-install-btn">
              <Download size={20} />
              Install App
            </button>
            <button onClick={onClose} className="pwa-cancel-btn">
              Maybe Later
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PWAPrompt;