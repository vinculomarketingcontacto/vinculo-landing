# Serve static site with nginx
FROM nginx:stable-alpine
LABEL maintainer="vinculo <hola@vinculo.example>"
COPY site/ /usr/share/nginx/html/
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
