import { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import api from '../services/api';
import { Link } from 'react-router-dom';
import '../styles/BoardList.css';

export default function BoardList() {
  const [boards, setBoards] = useState([]);
  const { user, logout } = useAuth();

  useEffect(() => {
    const fetchBoards = async () => {
      const res = await api.get('/boards');
      setBoards(res.data);
    };
    if (user) fetchBoards();
  }, [user]);

  const handleLogout = () => {
    logout();
    window.location.href = '/';
  };

  return (
    <div className="board-list-container">
      <div className="board-list-header">
        <h1 className="board-list-title">Your Boards</h1>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </div>

      <Link to="/boards/new" className="create-board-btn">
        + Create New Board
      </Link>

      <div className="board-grid">
        {boards.map(board => (
          <Link key={board._id} to={`/boards/${board._id}`} className="board-card">
            <h3 className="board-card-title">{board.title}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
}
