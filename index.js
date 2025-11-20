const express = require('express');
const app = express();
const path = require('path');

// Middleware
app.use(express.json());
app.use(express.static('public'));

// API routes
app.get('/api', (req, res) => {
  res.json({ 
    message: 'Chào mừng đến với API Gia Phả',
    version: '1.0.0',
    endpoints: [
      '/api/tree',
      '/api/members'
    ]
  });
});

app.get('/api/tree', (req, res) => {
  const treeData = {
    id: 1,
    name: "Nguyễn Văn A",
    birthYear: 1950,
    generation: 1,
    children: [
      {
        id: 2,
        name: "Nguyễn Văn B",
        birthYear: 1975,
        generation: 2,
        children: [
          {
            id: 3,
            name: "Nguyễn Thị C",
            birthYear: 2000,
            generation: 3
          },
          {
            id: 4,
            name: "Nguyễn Văn D",
            birthYear: 2002,
            generation: 3
          }
        ]
      },
      {
        id: 5,
        name: "Nguyễn Thị E",
        birthYear: 1978,
        generation: 2,
        children: [
          {
            id: 6,
            name: "Nguyễn Văn F",
            birthYear: 2005,
            generation: 3
          }
        ]
      }
    ]
  };
  res.json(treeData);
});

app.get('/api/members', (req, res) => {
  const members = [
    { id: 1, name: 'Nguyễn Văn A', generation: 1, birthYear: 1950, position: 'Ông Tổ' },
    { id: 2, name: 'Nguyễn Văn B', generation: 2, birthYear: 1975, position: 'Con trưởng' },
    { id: 3, name: 'Nguyễn Thị C', generation: 3, birthYear: 2000, position: 'Cháu nội' },
    { id: 4, name: 'Nguyễn Văn D', generation: 3, birthYear: 2002, position: 'Cháu nội' },
    { id: 5, name: 'Nguyễn Thị E', generation: 2, birthYear: 1978, position: 'Con thứ' },
    { id: 6, name: 'Nguyễn Văn F', generation: 3, birthYear: 2005, position: 'Cháu nội' }
  ];
  res.json(members);
});

// Serve frontend for any other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

module.exports = app;