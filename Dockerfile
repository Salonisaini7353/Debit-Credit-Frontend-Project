# Step 1: Base image
FROM node:18-alpine AS build

# Step 2: Working directory
WORKDIR /app

# Step 3: Copy package.json and install dependencies
COPY package*.json ./
RUN npm install

# Step 4: Copy project files and build React app
COPY . .
RUN npm run build

# Step 5: Use nginx to serve build files
FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html

# Expose port 80
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
