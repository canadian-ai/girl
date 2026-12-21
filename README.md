# GRP — Grammar Refactoring Protocol

<p align="center">
  <a href="https://github.com/canadian-ai/girl/releases/latest"><picture><source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/github/release/canadian-ai/girl.svg?variant=ghost&amp;size=xs&amp;mode=dark"><img alt="Latest GRP implementation release" src="https://shieldcn.dev/github/release/canadian-ai/girl.svg?variant=ghost&amp;size=xs&amp;mode=light"></picture></a>
  <a href="https://github.com/canadian-ai/girl/actions/workflows/ci.yml"><picture><source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/github/ci/canadian-ai/girl.svg?variant=ghost&amp;size=xs&amp;mode=dark&amp;workflow=ci.yml&amp;branch=master"><img alt="CI status for master" src="https://shieldcn.dev/github/ci/canadian-ai/girl.svg?variant=ghost&amp;size=xs&amp;mode=light&amp;workflow=ci.yml&amp;branch=master"></picture></a>
  <a href="LICENSE"><picture><source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/github/license/canadian-ai/girl.svg?variant=ghost&amp;size=xs&amp;mode=dark"><img alt="Apache 2.0 license" src="https://shieldcn.dev/github/license/canadian-ai/girl.svg?variant=ghost&amp;size=xs&amp;mode=light"></picture></a>
</p>

**Code quality for coding agents.** The GRP reference implementation scans a local repository and ranks the
refactors worth doing first. Each finding includes the exact code span, a proposed
fix, and verification commands from the repo. Give the results to Claude Code,
Codex, OpenCode, or any agent that can run a CLI.

[Quick start](#quick-start) · [Agent workflow](#agent-workflow) · [Documentation](#documentation) · [Contributing](CONTRIBUTING.md)

## Naming and compatibility

GRP (Grammar Refactoring Protocol) is the canonical public name for the protocol and its reference implementation. Use **GRP by Canadian AI Solutions** in procurement materials, product communication and new documentation. The historical name GIRL (Grammar-Informed Refactoring Language) is retired from active branding; it remains in historical records and existing technical identifiers such as the `girl` executable, install paths, repository URLs and configuration contracts. Those identifiers remain supported; this naming transition changes no protocol behavior or compatibility. GRP is a software engineering capability, not a separate customer-facing product requirement.

## Quick start

Install with Go 1.27.4+ and make sure Go’s binary directory is on your `PATH`.
You can also download the Linux x86-64 binary from the [latest release](https://github.com/canadian-ai/girl/releases/latest).

```bash
go install github.com/canadian-ai/girl/cmd/girl@latest
girl next /path/to/your/repo
```

Run `girl next` from a repository root to skip the path. It returns the top five
findings by default. Use `--limit` to change the count or `-o json` to get
structured output for an agent.

<details>
<summary>Try the GRP implementation on a bundled Go example</summary>

From a clone of this repository, run the command below.

```bash
girl next examples/real-refactors/go-before --limit 1 --excerpt-lines 0
```

```text
GIRL next: 1 of 1 locations (3 diagnostics, 1 files, all scope)

1. [HIGH] examples/real-refactors/go-before/main.go:27 (processOrder)
   do: Simplify branching logic in processOrder with guard clauses and early returns
```

</details>

## Agent workflow

1. Run `girl next -o json` to get a ranked list with excerpts and proposed fixes.
2. Have the agent fix one finding.
3. Run `girl check --changed` to apply the repo’s quality gates and execute its verification commands.
4. Run `girl next --changed` to confirm the finding is gone and review any remaining issues.

The GRP implementation analyzes Go, Rust, and JavaScript/TypeScript, including React. Generated,
vendored, and minified files are skipped. Findings have versioned JSON schemas
and deterministic ordering, so agents can compare results across runs.

### Install an agent integration

```bash
girl install claude
girl install codex
girl install opencode
```

Run `girl agent sync` to add the workflow to a project’s `AGENTS.md`. Any
agent can use `girl capabilities` to discover commands and options as JSON.

## Commands

| Goal | Command |
| --- | --- |
| Find the highest-value fixes | `girl next [path]` |
| Set up a repo’s quality policy | `girl init` |
| Check the current changes | `girl check --changed` |
| Generate a structured refactoring plan | `girl plan [path] -o grp-json` |
| Prepare a context pack for an agent | `girl pack [path]` |
| Run a local HTTP API | `girl serve --root .` |

Run `girl <command> --help` for command options. The implementation emits plans in the
[Grammar Refactoring Protocol (GRP)](docs/spec/core.md), which connects
diagnostics, refactoring steps, and verification.

## Documentation

- [Agent handoff demo](docs/demos/agent-handoff.md) for a complete worked example.
- [Quality policy and enforcement](docs/enforcement.md) for configuration, complexity baselines, and CI.
- [Benchmarks and load tests](docs/benchmarks.md) for large-repo results and reproduction commands.
- [Language bindings](docs/bindings/maturity.md) and [protocol specification](docs/spec/core.md) for deeper integration.
- [Privacy and context packs](docs/privacy.md) for local analysis and export controls. The opt-in [decision model](docs/extensions/decisions.md) uses a hosted provider.

## Development

```bash
go build -o girl ./cmd/girl/
go vet ./...
go test ./...
```

See [CONTRIBUTING.md](CONTRIBUTING.md) and [AGENTS.md](AGENTS.md) for project
conventions. Released under the [Apache 2.0 license](LICENSE). See [NOTICE](NOTICE).
