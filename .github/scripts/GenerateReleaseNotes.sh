#!/bin/bash
# Generate path-based GitHub release notes for a version tag.
set -euo pipefail

tag=${1:?Usage: GenerateReleaseNotes.sh <tag>}
commit=$(git rev-parse --verify "refs/tags/$tag^{commit}")
range=$commit

# Accept legacy release tags as the baseline for the first v-prefixed release.
if previous_tag=$(git describe --tags --abbrev=0 --first-parent \
    --match 'v[0-9]*.[0-9]*.[0-9]*' \
    --match '[0-9]*.[0-9]*.[0-9]*-release' "$commit^" 2>/dev/null); then
    range="refs/tags/$previous_tag..$commit"
fi

write_section() {
    local title=$1
    shift
    local changes
    changes=$(git log --full-history --no-merges --format='- %s (%h)' "$range" -- "$@")

    printf '## %s\n\n' "$title"
    printf '%s\n\n' "${changes:-No changes.}"
}

write_section 'Package' packages/lib/
# The website is currently in apps/docs. Include apps/web for its requested path.
write_section 'Website' apps/web/ apps/docs/
write_section 'World API' apps/api/
