import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';

const SOCKET_URL = 'http://localhost:5001';

let socket;

export const useRealtime = (boardId) => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    if (!boardId) return;

    socket = io(SOCKET_URL);

    socket.on('connect', () => {
      socket.emit('joinBoard', boardId);
    });

    socket.on('cardMoved', (data) => {
      setEvents(prev => [...prev, { type: 'CARD_MOVED', ...data }]);
    });

    socket.on('commentAdded', (data) => {
      setEvents(prev => [...prev, { type: 'COMMENT_ADDED', ...data }]);
    });

    return () => {
      socket.disconnect();
    };
  }, [boardId]);

  return events;
};