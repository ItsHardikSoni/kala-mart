# Contributing to Kala-Mart

Thank you for your interest in contributing to Kala-Mart. Contributions of code,
documentation, bug reports, design improvements, and tests are welcome.

## Before you start

- Read the setup instructions in [README.md](README.md).
- Check existing issues and pull requests before starting work.
- Open an issue to discuss a significant feature or behavior change.
- Never commit secrets, environment files, API keys, or credentials.

## Development setup

Install the frontend dependencies and start the local development server:

```bash
npm install
npm run dev
```

Create the required environment files from the project's existing configuration,
and keep real credentials only in local files excluded by `.gitignore`.

## Making a change

1. Fork the repository and create a focused branch:

   ```bash
   git checkout -b feature/your-feature-name
   ```

2. Make the smallest complete change needed for the issue.
3. Follow the existing TypeScript, React, and Tailwind CSS conventions.
4. Update documentation when behavior or setup instructions change.
5. Run the relevant checks before opening a pull request:

   ```bash
   npm run lint
   npm run build
   ```

## Pull requests

- Use a clear title and describe the problem, solution, and tests performed.
- Link related issues when applicable.
- Include screenshots or recordings for visual changes.
- Keep changes focused and avoid unrelated formatting or cleanup.
- Verify that no `.env` files or credentials are included.

## Reporting bugs

Include:

- A clear description of the problem.
- Steps to reproduce it.
- Expected and actual behavior.
- Browser, operating system, and relevant environment details.
- Screenshots or logs, if available.

## License

By contributing, you agree that your contributions may be distributed under the
same licenses as this project:

- Source code under the [MIT License](LICENSE).
- Documentation under the [Creative Commons Attribution 4.0 International License](LICENSE-DOCUMENTATION).
