# pjsip-development-assistant README

PJSIP Development Assistant is a Visual Studio Code extension that helps developers build applications using the PJSIP library. It provides productivity features and guidance for common SIP development tasks.

## Features

1. **Code Snippets**
	- Quickly insert common PJSIP operations (initialization, registration, making a call, event handling) in C/C++ files using snippet prefixes like `pjsip-init`, `pjsip-register`, etc.

2. **Documentation Lookup**
	- Use the command palette to open the official PJSIP documentation in your browser for quick API reference.

3. **Autocompletion & Hover Information**
	- Get autocompletion suggestions for key PJSIP functions when typing in C/C++ files. Function details and usage are shown in the suggestion list.

4. **Build System Guidance**
	- View example CMakeLists.txt and Makefile templates for integrating PJSIP into your project. Use the command palette to show build system guidance in the output panel.

5. **Debugging/Logging & Error Troubleshooting**
	- Access tips for enabling and configuring PJSIP logging, and see common error codes with troubleshooting advice. Commands display guidance in the output panel.

## Usage

- Open a C or C++ file and type a snippet prefix to insert code.
- Use the Command Palette (Ctrl+Shift+P) and search for:
  - `Open PJSIP Documentation`
  - `Show PJSIP Build System Guidance`
  - `Show PJSIP Debugging/Logging Guidance`
  - `Show PJSIP Error Troubleshooting`

## Requirements

- Visual Studio Code 1.80.0 or newer
- C/C++ development environment

## Known Issues

- Autocompletion is limited to a set of common PJSIP functions.
- Build system templates use placeholder variables; adjust paths and variables for your environment.

## Release Notes

### 1.0.0
- Initial release with code snippets, documentation lookup, autocompletion, build system guidance, debugging/logging, and error troubleshooting features.

## Following extension guidelines

Ensure that you've read through the extensions guidelines and follow the best practices for creating your extension.

* [Extension Guidelines](https://code.visualstudio.com/api/references/extension-guidelines)

## Working with Markdown

You can author your README using Visual Studio Code. Here are some useful editor keyboard shortcuts:

* Split the editor (`Cmd+\` on macOS or `Ctrl+\` on Windows and Linux).
* Toggle preview (`Shift+Cmd+V` on macOS or `Shift+Ctrl+V` on Windows and Linux).
* Press `Ctrl+Space` (Windows, Linux, macOS) to see a list of Markdown snippets.

## For more information

* [Visual Studio Code's Markdown Support](http://code.visualstudio.com/docs/languages/markdown)
* [Markdown Syntax Reference](https://help.github.com/articles/markdown-basics/)

**Enjoy!**
