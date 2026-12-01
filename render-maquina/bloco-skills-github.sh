# Igor, 01/12: "deveria ficar centralizado em um único local". O original das skills é o GitHub (repositório
# criativos-sda: a skill mãe + skills/tg-* + skills/compradas/*). Com o token de leitura em ~/.github-token, a máquina
# baixa a versão nova a cada ciclo e instala; o pacote do Supabase fica só de reserva (sem token ou GitHub fora do ar).
GH_OK=0
if [ -s "$HOME/.github-token" ] && command -v git >/dev/null; then
  G="$HOME/git/criativos-sda"
  GH_AUTH="Authorization: Basic $(printf 'x-access-token:%s' "$(cat "$HOME/.github-token")" | base64 -w0)"
  if [ -d "$G/.git" ]; then
    git -C "$G" -c http.extraHeader="$GH_AUTH" fetch -q --depth 1 origin "${SKILLS_BRANCH:-main}" 2>/dev/null && git -C "$G" reset -q --hard FETCH_HEAD && GH_OK=1
  else
    mkdir -p "$HOME/git" && git -c http.extraHeader="$GH_AUTH" clone -q --depth 1 --branch "${SKILLS_BRANCH:-main}" "${SKILLS_REPO:-https://github.com/Bryan-marxt/criativos-sda}" "$G" 2>/dev/null && GH_OK=1
  fi
  unset GH_AUTH
  if [ "$GH_OK" = 1 ]; then
    novo=$(git -C "$G" rev-parse HEAD)
    if [ "$novo" != "$(cat "$HOME/.claude/skills/.github-versao" 2>/dev/null)" ] && [ -f "$G/SKILL.md" ]; then
      # skill mãe: sem apagar nem sobrescrever o que é só da máquina (chaves, local.json, config.json, estado.json com a
      # numeração de AD/remessa, histórico, logs; o Codigo.gs da máquina pode ter o token do Apps Script colado)
      mkdir -p "$SKILL_DIR"
      tar -C "$G" --exclude=./.git --exclude=./skills --exclude=./chaves --exclude=./local.json --exclude=./config.json \
        --exclude=./estado.json --exclude=./historico --exclude=./apps-script/Codigo.gs --exclude='*.log' -cf - . | tar -C "$SKILL_DIR" -xf -
      for d in "$G"/skills/tg-*/ "$G"/skills/compradas/*/; do
        [ -f "$d/SKILL.md" ] || continue
        dest="$HOME/.claude/skills/$(basename "$d")"
        rm -rf "$dest.novo" && cp -a "$d" "$dest.novo" && rm -rf "$dest" && mv "$dest.novo" "$dest"
      done
      echo "$novo" > "$HOME/.claude/skills/.github-versao"
      echo "$(date -Is) skills atualizadas do GitHub: $novo" >> "$JOBS/render-fila.log"
    fi
  else
    echo "$(date -Is) GitHub indisponível; skills seguem pelo pacote do Supabase" >> "$JOBS/render-fila.log"
  fi
fi
