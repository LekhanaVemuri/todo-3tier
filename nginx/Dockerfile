FROM nginx:alpine

# Remove default config
RUN rm /etc/nginx/conf.d/default.conf

# Copy custom config
COPY todo.conf /etc/nginx/conf.d/todo.conf

