#!/bin/sh
# Publish changes to the live site in one step.
#
#   ./publish.sh "Add a new book"
#
# It bumps the version on the page's styles and scripts (so returning visitors
# get the new list, not a cached copy), commits everything, and pushes to main.
# GitHub Pages updates the live site about a minute later.

set -e
cd "$(dirname "$0")"

message="${1:-Update wishlist}"

branch=$(git branch --show-current)
if [ "$branch" != "main" ]; then
  echo "You're on '$branch'. Switch to main first:  git switch main"
  exit 1
fi

if [ -z "$(git status --porcelain)" ]; then
  echo "Nothing has changed, so there's nothing to publish."
  exit 0
fi

# Bump ?v=N on the files list.html loads.
current=$(sed -n 's/.*styles\.css?v=\([0-9][0-9]*\).*/\1/p' list.html | head -1)
next=$(( ${current:-0} + 1 ))
sed -i.bak "s/?v=${current}\"/?v=${next}\"/g" list.html && rm -f list.html.bak

git add -A
git commit -q -m "$message"
git push -q origin main

echo "Published (version $next). The live site updates in about a minute:"
echo "https://mpowell1.github.io/christmas-list/"
