#!/bin/bash

# Meeting Markdown Converter - Backend Başlatma Scripti

echo "🚀 Meeting Markdown Converter Backend başlatılıyor..."

# Backend dizinine git
cd "$(dirname "$0")/backend"

# Virtual environment kontrolü
if [ ! -d "venv" ]; then
    echo "📦 Virtual environment oluşturuluyor..."
    python3 -m venv venv
fi

# Virtual environment'ı aktifleştir
echo "🔧 Virtual environment aktifleştiriliyor..."
source venv/bin/activate

# Bağımlılıkları yükle
echo "📚 Bağımlılıklar kontrol ediliyor..."
pip install -r requirements.txt

# Backend'i başlat
echo "🌟 Backend başlatılıyor (http://localhost:8000)..."
echo "📖 API dokümantasyonu: http://localhost:8000/docs"
echo "🛑 Durdurmak için Ctrl+C tuşlayın"
echo ""

uvicorn main:app --reload --host 0.0.0.0 --port 8000
