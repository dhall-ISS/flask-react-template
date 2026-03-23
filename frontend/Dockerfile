FROM node:20-slim

WORKDIR /app

# Copy manifests first (helps caching when you later remove the bind mount)
COPY package.json ./

EXPOSE 5173

CMD ["sh", "-c", "if [ ! -d node_modules ] || [ -z \"$(ls -A node_modules 2>/dev/null)\" ]; then npm install; fi; npm run dev -- --host 0.0.0.0 --port 5173"]

