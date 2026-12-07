#!/bin/bash
cd "$(dirname "$0")"
if [[ -n $(git status -s) ]]; then
    git add .
    git commit -m "Auto-push $(date '+%Y-%m-%d %H:%M')"
    git push
fi
