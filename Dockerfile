# Dockerfile for Samadhaan Trust Backend (Node.js + Express)
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the app
COPY . .

# Expose the backend port (change if needed)
EXPOSE 3000

# Start the server
CMD ["node", "src/server.js"]
