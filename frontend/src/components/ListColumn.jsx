import { useState } from 'react';
import { useDrop } from 'react-dnd';
import Card from './Card.jsx';
import api from '../services/api.jsx';
import '../styles/ListColumn.css';

export default function ListColumn({ list, cards, boardId, onCardMoved }) {
  const [showAddCard, setShowAddCard] = useState(false);
  const [newCardTitle, setNewCardTitle] = useState('');

  const handleAddCard = async () => {
  if (!newCardTitle.trim()) return;
  try {
    const { data: newCard } = await api.post("/cards", { 
      listId: list._id, 
      boardId, 
      title: newCardTitle 
    });

    setNewCardTitle('');
    setShowAddCard(false);

    cards.push(newCard);  
    onCardMoved && onCardMoved(); 
  } catch (err) {
    console.error("Failed to add card", err.response?.data || err.message);
  }
};

  const [, dropRef] = useDrop(() => ({
    accept: 'CARD',
    drop: (item) => {
      if (!item.id) return;
      const prevCard = cards[cards.length - 1];
      const newPosition = (prevCard?.position || 0) + 1000;
      onCardMoved && onCardMoved(item.id, item.listId, list._id, newPosition);
    },
  }));

  return (
    <div ref={dropRef} className="list-column">
      <h3 className="list-title">{list.title}</h3>

      <div className="cards-container">
        {cards.map((card) => (
          <Card key={card._id} card={card} boardId={boardId} />
        ))}

        {showAddCard ? (
          <div className="add-card-form">
            <input type="text" placeholder="Enter card title..." value={newCardTitle} onChange={(e) => setNewCardTitle(e.target.value)} autoFocus className="add-card-input" />
            <button onClick={handleAddCard} className="add-card-btn">
              Save
            </button>
          </div>
        ) : (
          <button  onClick={() => setShowAddCard(true)} className="add-card-toggle" >
            + Add card
          </button>
        )}
      </div>
    </div>
  );
}
