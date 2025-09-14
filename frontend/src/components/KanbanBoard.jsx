import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import api from '../services/api.jsx';
import ListColumn from './ListColumn.jsx';
import ActivitySidebar from './ActivitySidebar.jsx';
import '../styles/KanbanBoard.css';

export default function KanbanBoard() {
  const location = useLocation();
  const navigate = useNavigate();
  const boardIdFromPath = location.pathname.split('/')[2];

  const [data, setData] = useState({ board: {}, lists: [], cardsByList: {}, events: [] });
  const [searchQuery, setSearchQuery] = useState('');
  const [newTitle, setNewTitle] = useState('');

  const fetchBoardData = async (boardId) => {
    try {
      const res = await api.get(`/boards/${boardId}`);
      setData(res.data);
    } catch (err) {
      console.error('Failed to fetch board', err);
      alert('Failed to fetch board');
    }
  };

  const handleCreateBoard = async () => {
    if (!newTitle.trim()) return alert('Enter a board title!');
    try {
      const res = await api.post('/boards/new', { title: newTitle });
      const newBoardId = res.data._id;
      navigate(`/boards/${newBoardId}`, { replace: true });
      fetchBoardData(newBoardId);
    } catch (err) {
      console.error('Failed to create board', err);
      alert('Failed to create board');
    }
  };

  const handleCardMove = async (cardId, fromListId, toListId, newPosition) => {
    if (!cardId || !toListId || !newPosition) return;

    try {
      await api.patch('/cards/move', {
        boardId: boardIdFromPath,
        cardId,
        listId: toListId,
        fromListId,
        newPosition
      });
      fetchBoardData(boardIdFromPath);
    } catch (err) {
      console.error('Failed to move card', err.response?.data || err.message);
    }
  };

  useEffect(() => {
    if (boardIdFromPath && boardIdFromPath !== 'new') fetchBoardData(boardIdFromPath);
  }, [boardIdFromPath]);

  if (boardIdFromPath === 'new') {
    return (
      <div className="kanban-new-board">
        <h2>Create a New Board</h2>
        <input type="text" placeholder="Board Title" value={newTitle} onChange={(e) => setNewTitle(e.target.value)}/>
        <button onClick={handleCreateBoard}>Create Board</button>
      </div>
    );
  }

  const filteredLists = data.lists.filter(list =>
    !searchQuery ||
    data.cardsByList[list._id]?.some(card =>
      card.title.toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="kanban-board">
        <div className="kanban-lists">
          <div className="lists-container">
            {filteredLists.map(list => (
              <ListColumn key={list._id} list={list} cards={data.cardsByList[list._id] || []} boardId={boardIdFromPath} onCardMoved={handleCardMove} /> ))}
          </div>
        </div>
        <ActivitySidebar events={data.events || []} />
      </div>
    </DndProvider>
  );
}
