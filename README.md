# Real-Time Geo-Tracker (Node.js & Socket.io)

A real-time vehicle tracking dashboard simulation built using Node.js, TypeScript, Socket.io, and Leaflet.js. The server simulates vehicle movements, and the frontend updates their positions on an interactive map instantly without refreshing the page.

## Features
- **Real-Time Updates**: Vehicle positions are updated every 2 seconds via WebSockets.
- **Interactive Map**: Built with Leaflet.js and OpenStreetMap.
- **Backend Simulation**: Node.js generates random movement patterns for vehicles.
- **TypeScript**: Type-safe backend code.

## Tech Stack
- **Backend**: Node.js, Express, TypeScript, Socket.io
- **Frontend**: HTML5, Leaflet.js, Socket.io Client

## Setup and Installation

1. Clone the repository:
   ```bash
   git clone <your-repository-url>
   cd geo-tracker