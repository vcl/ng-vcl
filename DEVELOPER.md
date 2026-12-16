# Developing, Building, Testing and Deploying

## Developing

```sh
npm run dev:demo
```

Open [http://localhost:3000/](http://localhost:3000/) to see the demo browser.

## Testing

```sh
npm run test
```

## Commit Message Guidelines

The commits must be [Commitizen](https://github.com/commitizen/cz-cli) friendly.
There is no commit message validation, so make sure your commits stuck to the guidelines before pushing.

## Building and Deploy the Docs

Building and deploying the docs is done automatically via GH Actions for the branches `dev` and `master`.

## Releasing

The published peer dependencies come from `lib/ng-vcl/package.json`. Running
`npm version` at the workspace root updates the workspace version only. The
release script bumps both versions, but it does not change peer ranges.

After an Angular upgrade, check the library's Angular, CDK and RxJS ranges
against the versions tested by the workspace. Run `npm run build:ng-vcl` and
inspect `dist/ng-vcl/package.json` before starting the release. To verify the
artifact without publishing, run `npm pack ./dist/ng-vcl` and install the
resulting tarball in a clean consumer with `npm install --strict-peer-deps`.

### Automatic

Use script at `.github/release.sh` and replace `X.X.X` with the version:

```sh
./.github/release.sh X.X.X
```

### Manual

0. Make sure you're in a clean git state (`git status` should report "nothing to commit").
1. Bump the version numbers in both `package.json` and `lib/ng-vcl/package.json`.
2. Run `npm run changelog` to update `CHANGELOG.md`.
3. Run `npm run build` to build the library.
4. Commit with the message `chore: release`.
5. Create a tag using `git tag vX.X.X` replacing `X.X.X` with the version.
6. Push commit using `git push --all` (to include tags)
7. Publish the release `npm run publish`
