# Real-Time Chat Application

This project is a *Real-Time Chat Application* developed as part of an *Internship Task*.
It enables multiple users to communicate with each other instantly using *WebSocket technology*.

---

## Project Overview

The application allows users to send and receive messages in real time.
Each message displays the *sender name* and the *time* at which the message was sent.
The project is divided into a frontend and a backend for better structure and scalability.

---

## Features

- Real-time messaging using WebSocket
- Multiple users can chat simultaneously
- Displays sender name with each message
- Shows timestamp for every message
- Simple and user-friendly interface

---

## Tech Stack

Frontend:
- React
- CSS

Backend:
- Node.js
- WebSocket

Tools:
- npm
- Git
- VS Code

---

## Project Structure

task2-chat-project
│
├── chat-frontend
│   ├── src
│   ├── public
│   ├── App.js
│   ├── index.js
│   ├── package.json
│   └── package-lock.json
│
├── server.js
├── .gitignore
└── README.md

---

## Steps to Run This Project

1) Install *Node.js and npm* on your system.

2) Clone the repository:
   git clone <your-github-repository-link>

3) Start the backend server:
   cd task2-chat-project
   npm install
   node server.js

   Backend will run on:
   http://localhost:8080

4) Start the frontend application:
   Open a new terminal window
   cd chat-frontend
   npm install
   npm start

   Frontend will run on:
   http://localhost:3000

---

## Important Notes

- The node_modules folder is not included in the repository.
- It is automatically generated using the npm install command.
- Make sure the backend server is running before using the chat application.
- An active internet connection is required to install dependencies.

---

## Internship Information

- Project Type: Internship Task
- Project Name: Real-Time Chat Application

---

## Author

Varun