# GIRL Benchmarks and Proof Reports

GIRL benchmark reports summarize analyzer findings for a local repository clone.
They are designed to make refactoring risk and agent-handoff risk easy to share
in issues, pull requests, and screenshots.

## Benchmark a local clone

Clone a repository locally, then run `girl benchmark` against the checked-out
folder. For example, to benchmark Kubernetes Go code:

```bash
git clone https://github.com/kubernetes/kubernetes
girl benchmark kubernetes --lang go --output markdown
```

## Generate a proof report

Use `girl prove` when you want a higher-level health report with a 0-100 score
and suggested improvement categories. For example, to inspect a Next.js clone:

```bash
git clone https://github.com/vercel/next.js
girl prove next.js --lang ts --output markdown
```

## How to interpret reports

GIRL is not judging code quality universally. A diagnostic count is not a moral
score and does not replace project context, domain expertise, or maintainers'
judgment.

Instead, GIRL surfaces:

- refactoring risk, such as high-complexity functions, deep nesting, and large
  files or components;
- agent-handoff risk, where broad or tangled code may be harder for an AI coding
  agent to modify safely;
- repeatable evidence that can be compared across commits or local experiments.

The benchmark and proof commands operate on local paths only and reuse the same
analyzer pipeline as `girl analyze`.

## Tested on large codebases

Every CI run analyzes a 6,000-file synthetic monorepo (planted hotspots plus generated, vendored, and fixture noise) and the full Go standard library, and asserts: exact file accounting, no findings in generated or vendored code, the planted hotspot ranked first, identical output across runs and worker counts, no absolute paths in output, and a valid GRP plan. `make scale-bench` repeats this against pinned real-world repositories:

| Repository | Language | Files analyzed | Findings | v0.1.29 | v0.1.30 | Now |
|---|---|---:|---:|---:|---:|---:|
| Kubernetes v1.31.0 | Go | 5,489 | 3,967 | 15.2s | 3.6s | **1.6s** |
| Go 1.25 standard library | Go | 3,344 | 5,652 | 41.8s | 15.3s | **1.5s** |
| VS Code 1.95.0 | TypeScript | 4,965 | 4,561 | 61.3s (1 finding) | 26.3s | **10.5s** |
| TSX fixture monorepo (`k6-corpus`) | React | 2,250 | 7,500 | 16.9s | 7.8s | **3.1s** |
| Excalidraw v0.18.0 | TypeScript / React | 531 | 731 | 3.7s | 1.9s | **0.8s** |
| ripgrep 14.1.1 | Rust | 98 | 280 | 0.7s | 0.3s | **0.3s** |

<sub>`girl benchmark`, one fresh process per run, 4 vCPU Linux, warm file and Go build caches. v0.1.29 also analyzed generated files: in Kubernetes, 2,753 of 8,295 Go files carry a `Code generated ... DO NOT EDIT` header, and those produced roughly half of its findings. Every speed-up since v0.1.30 was checked byte-for-byte against the previous `analyze`/`next` output on these corpora.</sub>

```bash
make scale          # 10x synthetic monorepo + Go standard library (runs in CI)
make scale-bench    # + Kubernetes, VS Code, Excalidraw, ripgrep at pinned tags
GIRL_SCALE=1 GIRL_SCALE_CORPUS=/path/to/your/repo go test ./internal/commands -run TestScale -v
```

## Load-tested on different hardware (k6)

`scripts/k6-hardware.sh` runs `girl serve` in containers capped to different CPU and memory budgets and drives each with [k6](https://k6.io), simulating agents in their edit loop (`girl next` on a change-sized target, 0.5s think time) alongside a repo-wide rescan. The corpus is GIRL's own TSX fixtures (`testdata/real`, the golden React components, `examples/`): one copy as the agent's change, 250 copies (2,250 files, 7,500 findings) as the monorepo.

| Profile | CPUs / memory | Agent p50 | Agent p95 | Queue p95 | Repo scan (2,250 TSX files) | Memory after run |
|---|---|---:|---:|---:|---:|---:|
| edge | 1 / 1 GB | 149 ms | 424 ms | 197 ms | 12.0 s | 203 MiB |
| laptop | 2 / 4 GB | 49 ms | 72 ms | 7 ms | 6.4 s | 183 MiB |
| ci | 4 / 8 GB | 34 ms | 53 ms | 3 ms | 3.4 s | 211 MiB |

<sub>4 agents + 1 concurrent repo scan per profile, `--max-concurrent 2`, 30 s each, 0% errors. Agent throughput is bounded by think time (~7 req/s for 4 agents). On one CPU, agent requests queue behind the repo scan. That is the cost of sharing a single core, and `Server-Timing` exposes it.</sub>

```bash
make k6                                          # one local run (k6 or Docker)
make k6-hardware                                 # edge, laptop, ci, workstation (skips profiles larger than the host)
PROFILES="edge laptop" DURATION=60s VUS=8 scripts/k6-hardware.sh
MODE=local scripts/k6-hardware.sh                # no Docker: taskset + GOMAXPROCS
```

GIRL sizes its worker pool from the container's CPU quota (cgroup v1 and v2), so a 1-CPU container runs one worker instead of one per host core. The `k6 hardware profiles` workflow runs edge, laptop, and ci on pull requests that touch analysis code, and publishes the table to the job summary.
