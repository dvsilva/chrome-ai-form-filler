# Public launch checklist

## Repository

- [ ] Change repository visibility to public after the final human review.
- [ ] Set the repository description to: “A privacy-aware Chrome extension for reviewed synthetic form filling with local WebAI, Faker, OpenRouter, and OpenAI.”
- [ ] Add topics: chrome-extension, manifest-v3, browser-ai, web-ai, faker, test-data, privacy, openrouter.
- [ ] Pin the README and latest stable release.
- [ ] Enable Issues and Discussions.
- [ ] Enable Dependabot alerts and security updates.
- [ ] Enable secret scanning and CodeQL.
- [ ] Protect main and require pull request review.

## Release

- [ ] Merge the reviewed release branch.
- [ ] Create the version tag matching package.json and manifest.json.
- [ ] Run the release workflow manually with that tag.
- [ ] Verify the ZIP checksum and archive root.
- [ ] Publish release notes and known limitations.
- [ ] Keep Chrome Web Store submission separate until policy and privacy review are complete.

## Announcement

- [ ] Publish the README link.
- [ ] Publish a short demo using the synthetic fixture.
- [ ] Link the WebAI troubleshooting tutorial.
- [ ] State clearly that external providers can receive selected descriptors.
- [ ] Invite feedback through Discussions and safe bug reports through Issues.
