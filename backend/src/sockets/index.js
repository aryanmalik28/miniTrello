const { Server } = require('socket.io');

module.exports = (server) => {
  const io = new Server(server, {
    cors: {
      origin: "http://localhost:5173",
      methods: ["GET", "POST"]
    }
  });

  io.on('connection', (socket) => {
    socket.on('joinBoard', (boardId) => {
      socket.join(boardId);
    });

    socket.on('disconnect', () => {});
  });

  return io;
};