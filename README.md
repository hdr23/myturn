# MyTurn - TV Watch Time Tracker

A simple app to track TV watch time between two partners and see who's turn it is.

## Run Locally with Docker

**Prerequisites:** Docker

1. Build the Docker image:
   ```bash
   docker build -t myturn .
   ```

2. Run the container:
   ```bash
   docker run -p 3000:3000 -d my-turn
   ```

3. Open your browser and navigate to `http://localhost:3000`

## Run Locally with Node.js

**Prerequisites:** Node.js

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the app:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:3000`
