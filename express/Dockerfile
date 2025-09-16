FROM node:latest

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the express application code
COPY express/ ./

# Expose port if needed (optional)
EXPOSE 3000

# Run the worker
CMD ["npx", "nodemon", "index.js"]
