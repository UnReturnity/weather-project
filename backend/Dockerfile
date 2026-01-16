# Use the official lightweight Node.js image
FROM node:18-alpine

# Create the working directory inside the container
WORKDIR /app

# Copy the package.json files first (for faster installs)
COPY package*.json ./

# Install the dependencies
RUN npm install

# Copy the rest of the backend code
COPY . .

# Expose the port the app runs on (5000)
EXPOSE 5000

# Start the server
CMD ["npm", "start"]