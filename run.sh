set -eu
npm install --ignore-scripts --no-audit --no-fund
for p in vize old vue; do
  echo "$p"
  SFC=$p npx vitest run --coverage
  cat coverage/coverage-final.json
done
