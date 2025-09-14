
import { useDrag } from 'react-dnd';
import '../styles/Card.css';

export default function Card({ card }) {
  const [{ isDragging }, dragRef] = useDrag(() => ({
    type: 'CARD',
    item: { id: card._id, listId: card.listId },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  return (
    <div ref={dragRef} className={`card ${isDragging ? 'dragging' : ''}`}>
      {card.title}
    </div>
  );
}
