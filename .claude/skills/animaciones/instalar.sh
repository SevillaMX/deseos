#!/usr/bin/env bash
# Baja las 7 herramientas de animación, cada una fija en la versión que se revisó el 26 dic 2026.
# No corre ningún script de ellas. Volver a correrlo no hace daño.
set -euo pipefail
DEST="${ANIMACIONES_DIR:-$HOME/.cache/lucidos-animaciones}"
mkdir -p "$DEST"
while read -r repo sha; do
  d="$DEST/${repo#*/}"
  [ -d "$d/.git" ] || git init -q "$d"
  # de HyperFrames solo hacen falta las skills (entero pesa ~400 MB)
  [ "$repo" != heygen-com/hyperframes ] || git -C "$d" sparse-checkout set skills
  if [ "$(git -C "$d" rev-parse -q --verify HEAD || true)" != "$sha" ]; then
    GIT_LFS_SKIP_SMUDGE=1 git -C "$d" remote get-url origin >/dev/null 2>&1 || git -C "$d" remote add origin "https://github.com/$repo"
    GIT_LFS_SKIP_SMUDGE=1 git -C "$d" fetch -q --depth 1 --filter=blob:none origin "$sha"
    GIT_LFS_SKIP_SMUDGE=1 git -C "$d" checkout -q FETCH_HEAD
  fi
  echo "listo $d"
done <<'LISTA'
heygen-com/hyperframes ee81f95785c862a4b6a69803884d1ce22de1b32d
cth9191/animate 7e5eb56feb2dd573f890e1b7b34748af43d58263
LottieFiles/motion-design-skill d77a9fc8cb371cab1ba5420df5bfd232cd14c9bb
diffusionstudio/lottie 3c72912fad543897f90045ed4d355813837927fc
adithya-s-k/manim_skill cef045011722d285692e3381d12d4d637da56e18
artemnovitckii/claude-animation-skills e225238a715e5533c0c8f1579eb159a2b849760a
remotion-dev/skills 2d814248b8204fd4ee081ec67a8d334f020a3b88
LISTA
