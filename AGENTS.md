Coding standards: follow `CODING_STANDARDS.md`. Read it before writing or
changing code.

Domain language is in `GLOSSARY.md`: this project's own terms, then the
platform's. Use those terms exactly.

Before using ui-sdk, follow the ui-sdk skill if it's installed, and read
`node_modules/@ui-sdk/react/docs/llms.txt`. To build a new component, also
search `node_modules/@ui-sdk/react/docs/core.md` by heading, and read
`rendering.md` next to it.

Commits follow Conventional Commits. A `commit-msg` hook and CI enforce it with
commitlint, and release-please writes `CHANGELOG.md` from them.
