#!/usr/bin/env bash
set -euo pipefail
export XDG_CURRENT_DESKTOP=GNOME
export DESKTOP_SESSION=gnome
export XDG_DATA_HOME="${RUNNER_TEMP:-/tmp}/glass-ci-keyring-data"
mkdir -p "$XDG_DATA_HOME"
# This process runs only inside the temporary CI login/session bus.
printf '%s' 'glass-ci-keyring-test-only' | gnome-keyring-daemon --unlock --components=secrets >/dev/null
# Playwright's Electron loader forces the insecure basic test store by default.
# Exercise the real unlocked CI keyring instead; application protection is unchanged.
node -e "const fs=require('fs'),p='node_modules/playwright-core/lib/server/electron/loader.js',s=fs.readFileSync(p,'utf8');if(!s.includes('--password-store=basic'))throw Error('Review updated Playwright keyring defaults');fs.writeFileSync(p,s.replace('--password-store=basic','--password-store=gnome-libsecret'))"
export MATHDESK_TEST_ASAR="$PWD/release/Glass-linux-x64/resources/app.asar"
for graph_test in linux-packaged-smoke.cjs sharing-smoke.cjs sharing-names-smoke.cjs graph-math-input-ui.cjs parametric-graphs-ui.cjs; do
  if [[ "$graph_test" == linux-packaged-smoke.cjs ]]; then
    GLASS_LINUX_EXE=/opt/Glass/glass xvfb-run -a node "test/$graph_test"
  else
    xvfb-run -a node "test/$graph_test"
  fi
done
