#!/bin/bash

echo "🐳 Starting PostgreSQL with Docker..."
docker-compose up -d

echo "⏳ Waiting for PostgreSQL to be ready..."
sleep 10

echo "🔧 Running Prisma migrations..."
npx prisma db push

echo "✅ Setup complete! Your application is ready to run."
echo ""
echo "To start the application:"
echo "  npm run start:dev"
echo ""
echo "To stop the database:"
echo "  docker-compose down"
