# Frontend Dockerfile - Serves static files with Nginx

# Use official Nginx image
FROM nginx:alpine

# Copy static files to Nginx html directory
COPY index.html /usr/share/nginx/html/
COPY style.css /usr/share/nginx/html/
COPY script.js /usr/share/nginx/html/

# Copy custom Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 80
EXPOSE 80

# Nginx starts automatically with the base image
# No need for CMD - nginx:alpine handles it
