#!/usr/bin/env bash
set -e

cd "$(dirname "$0")"

msg="${1:-update: 更新博客內容 $(date '+%Y-%m-%d %H:%M')}"

git add .
if git diff --cached --quiet; then
  echo "沒有偵測到新的改動，無需發布。"
  exit 0
fi

git commit -m "$msg"
git pull --rebase
git push
echo "✅ 已推送到 GitHub，Cloudflare 約 1 分鐘內會自動更新網站！"
