import { useState } from 'react';
import api from '../services/api.jsx';
import '../styles/CardModal.css';

export default function CardModal({ card, onClose, boardId, onCardUpdated }) {
  const [description, setDescription] = useState(card.description || '');
  const [labels, setLabels] = useState(card.labels || []);
  const [newLabel, setNewLabel] = useState('');

  const handleAddLabel = () => {
    if (newLabel.trim() && !labels.includes(newLabel.trim())) {
      setLabels([...labels, newLabel.trim()]);
      setNewLabel('');
    }
  };

  const handleRemoveLabel = (label) => {
    setLabels(labels.filter(l => l !== label));
  };

  const handleSave = async () => {
    try {
      const { data } = await api.patch(`/cards/${card._id}`, { description, labels });
      if (onCardUpdated) onCardUpdated(data);
      onClose();
    } catch (err) {
      console.error('Failed to save card', err);
      alert('Could not save changes.');
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <h2 className="modal-title">{card.title}</h2>

        <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description..." className="modal-textarea"/>

        <div className="modal-section">
          <h3 className="modal-subtitle">Labels</h3>
          <div className="labels-container">
            {labels.map(l => (
              <span key={l} className="label-chip">{l}
                <button onClick={() => handleRemoveLabel(l)} className="label-remove">
                </button>
              </span>
            ))}
          </div>

          <div className="label-input-group">
            <input type="text" value={newLabel} onChange={e => setNewLabel(e.target.value)} placeholder="Add label..." className="label-input" onKeyDown={e => e.key === 'Enter' && handleAddLabel()} />
            <button onClick={handleAddLabel} className="label-add-btn">
              Add
            </button>
          </div>
        </div>

        <div className="modal-actions">
          <button onClick={onClose} className="btn-cancel">Cancel</button>
          <button onClick={handleSave} className="btn-save">Save</button>
        </div>
      </div>
    </div>
  );
}
