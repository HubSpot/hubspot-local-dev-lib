## Contributing

To contribute, create a new branch and open a PR against `main`. If you don't have write access to this repository, fork it first. For more detailed instructions, see this [link](https://www.dataschool.io/how-to-contribute-on-github/).

#### Install the dependencies

```bash
yarn install
```

#### Generate a new build

```bash
yarn build
```

#### Validate your changes

Before opening a PR, run:

```bash
yarn prettier:write
yarn build
yarn lint
yarn test
yarn circular-deps
```

To run specific tests, use `yarn test <path>`. To run the tests in watch mode, use `yarn test:watch`.

#### Testing with the HubSpot CLI

When contributing to local-dev-lib, you may also need to test the changes in the HubSpot CLI.

##### Option 1: Local linking (for active development)

Use [yarn link](https://classic.yarnpkg.com/lang/en/docs/cli/link/) to symlink your local copy:

1. Run `yarn local-dev` in the local-dev-lib root to build and set up a symlink.
2. Run `yarn local-link` in the hubspot-cli-private root to use the symlinked local package.

To stop using your local local-dev-lib:

1. Run `yarn unlink` in the local-dev-lib root.
2. Run `yarn install --force` in the hubspot-cli-private root to restore the published version.

##### Option 2: Experimental NPM release (for testing in CI or sharing with others)

Publish an experimental version to NPM from your branch:

1. Push your branch, then run `yarn experimental-release`
2. In the CLI repo, update `package.json` to point to the experimental version (e.g., `"@hubspot/local-dev-lib": "5.15.0-experimental.0"`).
3. Run `yarn install --force` in the CLI repo to pull the experimental release.

## Merging

PRs are squash-merged into `main`. For stacked PRs, merge parent branch updates into the child branch instead of rebasing.

## Documentation

- [Publishing Releases](./PUBLISHING.md)
