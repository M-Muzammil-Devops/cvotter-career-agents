# Serve both static agent sites from one nginx container.
FROM nginx:alpine

COPY nginx.conf /etc/nginx/nginx.conf
COPY sites/career /usr/share/nginx/career
COPY sites/jobs /usr/share/nginx/jobs

EXPOSE 8080 8081
