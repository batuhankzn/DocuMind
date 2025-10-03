#!/bin/bash

# Meeting Markdown Converter - Frontend Başlatma Scripti

echo "🚀 Meeting Markdown Converter Frontend başlatılıyor..."

# Frontend dizinine git
cd "$(dirname "$0")/frontend"

# Node modules kontrolü
if [ ! -d "node_modules" ]; then
    echo "📦 Node modules yükleniyor..."
    npm install
fi

# Frontend'i başlat
echo "🌟 Frontend başlatılıyor (http://localhost:5173)..."
echo "🛑 Durdurmak için Ctrl+C tuşlayın"
echo ""

npm run dev
