#!/usr/bin/env bash
# Instala a máquina 24h numa VPS Ubuntu 24.04 nova (Hostinger KVM 8, 01/12), igual à da AWS.
# Rodar como root, no Console web:  curl -fsSL <url deste arquivo> | bash
# NÃO liga a fila (cron) nem copia chaves: isso vem depois, quando os logins estiverem feitos.
set -euo pipefail
export DEBIAN_FRONTEND=noninteractive
U=ubuntu

echo ">> 1/7 sistema e pacotes básicos"
apt-get update -y
apt-get install -y curl wget git unzip jq ffmpeg python3 python3-pip python3-venv python3-pil rsync cron \
  fonts-dejavu fonts-noto fonts-noto-color-emoji locales sudo ca-certificates gnupg
locale-gen pt_BR.UTF-8 >/dev/null || true
timedatectl set-timezone America/Sao_Paulo || true

echo ">> 2/7 usuário $U (mesmos caminhos da máquina da AWS: /home/$U)"
id "$U" >/dev/null 2>&1 || adduser --disabled-password --gecos "" "$U"
usermod -aG sudo "$U"
echo "$U ALL=(ALL) NOPASSWD:ALL" > /etc/sudoers.d/90-$U && chmod 440 /etc/sudoers.d/90-$U

echo ">> 3/7 área de trabalho leve (XFCE) para o Chrome Remote Desktop"
apt-get install -y xfce4 xfce4-terminal dbus-x11 xscreensaver- || apt-get install -y xfce4 xfce4-terminal dbus-x11
echo "exec /usr/bin/xfce4-session" > /home/$U/.chrome-remote-desktop-session
chown $U:$U /home/$U/.chrome-remote-desktop-session

echo ">> 4/7 Google Chrome e Chrome Remote Desktop"
cd /tmp
wget -q https://dl.google.com/linux/direct/google-chrome-stable_current_amd64.deb
wget -q https://dl.google.com/linux/direct/chrome-remote-desktop_current_amd64.deb
# o Chrome Remote Desktop novo pede libxtst6 >= 1.2.5; o Ubuntu 24.04 tem a 1.2.3. Pega a 1.2.5 do Debian
# (mesmas dependências, todas presentes no 24.04).
if ! dpkg --compare-versions "$(dpkg-query -W -f='${Version}' libxtst6 2>/dev/null || echo 0)" ge 2:1.2.5; then
  wget -q https://deb.debian.org/debian/pool/main/libx/libxtst/libxtst6_1.2.5-1_amd64.deb
  apt-get install -y ./libxtst6_1.2.5-1_amd64.deb
fi
apt-get install -y ./google-chrome-stable_current_amd64.deb ./chrome-remote-desktop_current_amd64.deb
getent group chrome-remote-desktop >/dev/null && usermod -aG chrome-remote-desktop "$U" || true  # versões novas não têm mais o grupo

echo ">> 5/7 Node 22"
curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
apt-get install -y nodejs

echo ">> 6/7 ferramentas Python da skill"
sudo -u $U -H python3 -m pip install --user --break-system-packages -q yt-dlp requests jsonschema pillow || true

echo ">> 7/7 Claude Code (no usuário $U)"
sudo -u $U -H bash -lc 'curl -fsSL https://claude.ai/install.sh | bash'
grep -q '.local/bin' /home/$U/.bashrc || echo 'export PATH="$HOME/.local/bin:$PATH"' >> /home/$U/.bashrc
sudo -u $U -H mkdir -p /home/$U/render-maquina /home/$U/render-jobs /home/$U/entregas /home/$U/trabalho /home/$U/.claude/skills

echo
echo "PRONTO. Versões:"
google-chrome --version || true
node --version; ffmpeg -version | head -1; python3 --version
sudo -u $U -H bash -lc '~/.local/bin/claude --version' || true
echo
echo "Próximo passo: avise o Claude no terminal do Igor que terminou."
