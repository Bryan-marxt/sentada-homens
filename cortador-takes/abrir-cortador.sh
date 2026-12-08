#!/bin/bash
# Abre o Cortador de Takes na máquina 24h (Linux). Só escuta em 127.0.0.1:8765; abra no Chrome da máquina.
DIR="$(cd "$(dirname "$0")" && pwd)"
export CORTADOR_DATA="${CORTADOR_DATA:-$HOME/.local/share/cortador-takes}"
export PATH="$DIR/venv/bin:$PATH"
cd "$DIR"
exec "$DIR/venv/bin/python3" -u server.py "$@"
