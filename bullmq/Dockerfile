FROM node:latest

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the bullmq application code
COPY bullmq/ ./


# Run the worker
CMD ["npx", "nodemon", "index.js"]
