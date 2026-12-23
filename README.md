# Vitest V8 coverage of a redirect-only Vue page

Vue Router removes the `definePage` call before SFC compilation. Only a comment
and whitespace remain inside `<script setup>`. The test imports the page without
mounting it, so generated `setup` code never runs.

## Run

```sh
git clone https://github.com/ktsn/vize-coverage-repro.git
cd vize-coverage-repro
sh run.sh
```

The script installs dependencies and runs the same test three times in
happy-dom. It prints each coverage report and its JSON before the next run
overwrites it. Vitest's filesystem module cache is disabled so each run
transforms the page with the selected plugin.

## Observed results

All three runs pass. Counts are covered / total.

| Run | SFC plugin | Statements | Functions |
| --- | --- | --- | --- |
| vize | @vizejs/vite-plugin 0.928.0 | 1/1 | 0/1 |
| old | @vizejs/vite-plugin 0.919.0 | 1/1 | 0/1 |
| vue | @vitejs/plugin-vue 6.1.1 | 0/0 | 0/0 |

With both Vize versions, the statement starts on the comment (line 2).
The uncovered function is named `setup` and points to `</script>` (line 4).
Neither location contains executable user code.

Tested on macOS 27.3 arm64 with Node.js 26.15.1, npm 11.21.3, Vue 3.5.47,
Vue Router 5.7.1, Vite 8.4.5, Vitest and @vitest/coverage-v8 5.1.2,
and happy-dom 21.0.4.
