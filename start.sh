#!/bin/bash

# ==========================================================================
# MD-PRESS LOCAL DEVELOPMENT SERVER STARTUP SCRIPT
# ==========================================================================

PORT=8080
PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo "--------------------------------------------------------"
echo "  🚀 Menjalankan Server Lokal untuk MD-Press"
echo "--------------------------------------------------------"
echo "Mencari runtime server..."

# Check if python3 is available
if command -v python3 &>/dev/null; then
    echo "✅ Python 3 ditemukan!"
    echo "Server akan berjalan pada: http://localhost:$PORT"
    echo "Tekan Ctrl+C untuk menghentikan server."
    echo "--------------------------------------------------------"
    python3 -m http.server $PORT --directory "$PROJECT_DIR"

# Check if node/npx is available
elif command -v npx &>/dev/null; then
    echo "✅ Node.js (npx) ditemukan!"
    echo "Server akan berjalan pada: http://localhost:$PORT"
    echo "Tekan Ctrl+C untuk menghentikan server."
    echo "--------------------------------------------------------"
    npx -y http-server "$PROJECT_DIR" -p $PORT -c-1

# Check if python2 is available
elif command -v python &>/dev/null; then
    echo "✅ Python 2 ditemukan!"
    echo "Server akan berjalan pada: http://localhost:$PORT"
    echo "Tekan Ctrl+C untuk menghentikan server."
    echo "--------------------------------------------------------"
    # Python 2 SimpleHTTPServer doesn't support --directory easily, so we change directory
    cd "$PROJECT_DIR"
    python -m SimpleHTTPServer $PORT

# Fallback: No runtime found
else
    echo "❌ Runtime tidak ditemukan!"
    echo "Untuk menjalankan server lokal di Termux, silakan instal Python atau Node.js:"
    echo " "
    echo "Pilihan A (Rekomendasi - Python):"
    echo "  pkg install python"
    echo "  bash start.sh"
    echo " "
    echo "Pilihan B (Node.js):"
    echo "  pkg install nodejs"
    echo "  bash start.sh"
    echo "--------------------------------------------------------"
    exit 1
fi
