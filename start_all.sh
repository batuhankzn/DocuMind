#!/bin/bash

# Meeting Markdown Converter - Tüm Servisleri Başlatma Scripti

echo "🚀 Meeting Markdown Converter - Tüm servisler başlatılıyor..."
echo ""

# Script dosyalarını çalıştırılabilir yap
chmod +x start_backend.sh
chmod +x start_frontend.sh

# Backend'i arka planda başlat
echo "🔧 Backend başlatılıyor..."
./start_backend.sh &
BACKEND_PID=$!

# Backend'in başlamasını bekle
echo "⏳ Backend'in başlaması bekleniyor..."
sleep 5

# Frontend'i başlat
echo "🎨 Frontend başlatılıyor..."
./start_frontend.sh &
FRONTEND_PID=$!

# Graceful shutdown için trap
cleanup() {
    echo ""
    echo "🛑 Servisler durduruluyor..."
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    exit 0
}

trap cleanup SIGINT SIGTERM

echo ""
echo "✅ Tüm servisler başlatıldı!"
echo "🌐 Frontend: http://localhost:5173"
echo "🔧 Backend: http://localhost:8000"
echo "📖 API Docs: http://localhost:8000/docs"
echo ""
echo "🛑 Durdurmak için Ctrl+C tuşlayın"
echo ""

# Her iki process'i de bekle
wait $BACKEND_PID
wait $FRONTEND_PID
