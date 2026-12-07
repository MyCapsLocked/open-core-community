# Community token reader

This standalone Nx workspace demonstrates a local design-token tool. Its CLI reads a token through a shared TypeScript interface and prints JSON. The MCP-style example runs once and exits. It uses an in-memory fixture.

## First run

Install Node 22 or newer, npm and Git. From this repository's root:

```sh
npm ci
npm run local
npm run check
```

Expect a JSON object with primary set to #336699 (fields name and value). The check type-checks the workspace, bundles the local app and tests its output. Use `npx nx show projects` to inspect the graph's project list.

## Make a contribution

On GitHub, fork the repository, clone your fork and branch from current main. In the local demo, make a contributor clone instead:

```sh
git clone ./open-core-community contributor
cd contributor
git switch -c improve-token-reader
npm ci
```

Run the clone command from the directory containing the demo repos. Edit `libs/tokens/index.ts` for shared behavior or `apps/local-mcp/index.ts` for local storage and output. For a first exercise, add a second field to the object returned by readToken. Update the test in apps/local-mcp and run `npm run check`. Commit with your own Git identity. Push the topic branch and open a PR against main. Include what changed and the command you tested. In the offline exercise, push your topic branch to origin and have the maintainer merge it into main in the community checkout.

## Dependencies and workspace settings

For dependency, alias or Nx changes, describe the package, exact version and reason in the PR. Maintainers regenerate package.json, nx.json and the two root tsconfig files. Coordinate those changes before merging dependent code. The package-lock.json is produced by npm and travels with the manifest. App-specific build targets and tests can be edited directly. The token library is imported from source as @demo/tokens.
