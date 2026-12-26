#!/usr/bin/env bash
# Checks a built copy of the public website: its pages are there, every local link works, and no game files are published.
# Usage: scripts/check-website.sh _site
set -euo pipefail
cd "$1"
bad=0
fail() { echo "Website check: $1"; bad=1; }
for f in index.html support.html privacy.html website/site.css; do [ -f "$f" ] || fail "$f is missing"; done
extra=$(find . -type f ! -path './website/*' ! -name index.html ! -name support.html ! -name privacy.html)
[ -z "$extra" ] || fail "these files should not be published: $extra"
if grep -q '<script' ./*.html; then fail "a page loads a script, so it may be the game"; fi
if grep -qE '\{\{|\{%|^---$' ./*.html; then fail "a page has unfinished template code"; fi
for page in ./*.html; do
  while read -r link; do
    file=${link%%#*}; id=
    case $link in *'#'*) id=${link#*#} ;; esac
    [ -n "$file" ] || file=$page
    if [ ! -f "$file" ]; then fail "$page links to $link, which does not exist"
    elif [ -n "$id" ] && ! grep -q "id=\"$id\"" "$file"; then fail "$page links to $link, but nothing there has that id"; fi
  done < <(grep -oE '(href|src)="[^"]*"' "$page" | sed -E 's/^[a-z]+="(.*)"$/\1/' | grep -vE '^(https?|mailto):')
done
[ "$bad" = 0 ] && echo "The website is fine"
exit "$bad"
