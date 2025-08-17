# Docker Setup for CardMove

This project includes Docker support for both development and production environments, with cross-platform compatibility (Windows, macOS, Linux).

## 🐳 Quick Start

### Development with Hot Reload

```bash
# Start development environment with hot reload
docker-compose up app-dev

# Or build and run manually
docker build -f Dockerfile.dev -t cardmove-dev .
docker run -p 3000:3000 -v $(pwd):/app cardmove-dev
```

### Production Build

```bash
# Build and run production container
docker-compose up app-prod

# Or manually
docker build -t cardmove-prod .
docker run -p 3001:3000 cardmove-prod
```

## 🚀 Services

### `app-dev` (Port 3000)
- **Hot reload enabled** with file watching
- **Volume mounting** for live code changes
- **Development optimizations** enabled
- **Best for**: Active development

### `app-prod` (Port 3001)
- **Production optimized** build
- **Standalone output** for minimal container size
- **Security hardened** with non-root user
- **Best for**: Production deployment

### `app-watch` (Port 3002)
- **Alternative watch mode** with enhanced polling
- **Cross-platform compatibility** (especially Windows)
- **Fallback option** if standard watch fails

## 🔧 Cross-Platform Compatibility

### Windows
- Uses `WATCHPACK_POLLING=true` for file watching
- Volume mounting works with Docker Desktop
- Compatible with WSL2

### macOS
- Native file watching support
- Volume mounting optimized for macOS
- Works with Docker Desktop

### Linux
- Native file watching support
- Volume mounting with full performance
- Works with Docker Engine

## 📁 File Structure

```
├── Dockerfile          # Production build
├── Dockerfile.dev      # Development with hot reload
├── docker-compose.yml  # Multi-service orchestration
├── .dockerignore       # Build optimization
└── DOCKER.md          # This documentation
```

## 🛠️ Commands

### Development
```bash
# Start development environment
docker-compose up app-dev

# Rebuild development container
docker-compose build app-dev

# View logs
docker-compose logs -f app-dev

# Stop development environment
docker-compose down
```

### Production
```bash
# Build production image
docker build -t cardmove-prod .

# Run production container
docker run -p 3001:3000 cardmove-prod

# Run in background
docker run -d -p 3001:3000 --name cardmove-prod cardmove-prod
```

### Utility Commands
```bash
# Clean up containers and images
docker-compose down --rmi all --volumes --remove-orphans

# View running containers
docker ps

# Access container shell
docker exec -it cardmove-dev sh
```

## 🔍 Troubleshooting

### File Watching Issues
If hot reload isn't working:

1. **Windows**: Ensure `WATCHPACK_POLLING=true` is set
2. **macOS**: Check Docker Desktop file sharing permissions
3. **Linux**: Verify volume mount permissions

### Port Conflicts
If ports are already in use:
```bash
# Change ports in docker-compose.yml
ports:
  - "3003:3000"  # Use different host port
```

### Performance Issues
For better performance on Windows:
```bash
# Use WSL2 backend in Docker Desktop
# Enable "Use the WSL 2 based engine"
```

## 🌐 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment mode | `development` |
| `WATCHPACK_POLLING` | Enable file watching | `true` |
| `CHOKIDAR_USEPOLLING` | Alternative watch mode | `true` |
| `PORT` | Application port | `3000` |

## 📦 Build Optimization

- **Multi-stage builds** for smaller production images
- **Layer caching** for faster rebuilds
- **Standalone output** for minimal runtime dependencies
- **Non-root user** for security
- **Alpine Linux** for minimal base image size

## 🔒 Security Features

- **Non-root user** (`nextjs:nodejs`)
- **Read-only filesystem** where possible
- **Minimal attack surface** with Alpine Linux
- **Environment isolation** between dev/prod
