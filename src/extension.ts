
// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from 'vscode';

// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {
	// Error Troubleshooting Command
	const errorTroubleshootingDisposable = vscode.commands.registerCommand('pjsip-development-assistant.errorTroubleshooting', () => {
		const errorCodes = [
			'PJSIP Error Codes:',
			'-----------------',
			'PJ_SUCCESS (0): Operation successful',
			'PJ_EUNKNOWN (70000): Unknown error',
			'PJ_EINVALIDOP (70001): Invalid operation',
			'PJ_ENOTFOUND (70002): Object not found',
			'PJ_EBUSY (70003): Object is busy',
			'PJ_ECANCELLED (70004): Operation cancelled',
			'PJ_ETIMEDOUT (70005): Operation timed out',
			'PJ_EEXISTS (70006): Object already exists',
			'',
			'Troubleshooting Tips:',
			'- Check log output for detailed error messages',
			'- Use pj_strerror(error_code) to get error description',
			'- Ensure all required libraries and dependencies are present',
			'- Verify network connectivity and SIP server configuration',
			'- Increase log level for more verbose output',
			'- Consult PJSIP documentation for specific error codes'
		].join('\n');
		vscode.window.showInformationMessage('PJSIP Error Troubleshooting: See details in output panel.');
		const output = vscode.window.createOutputChannel('PJSIP Error Troubleshooting');
		output.clear();
		output.appendLine(errorCodes);
		output.show();
	});
	context.subscriptions.push(errorTroubleshootingDisposable);
	// Debugging/Logging Guidance Command
	const debugLoggingDisposable = vscode.commands.registerCommand('pjsip-development-assistant.debugLoggingGuidance', () => {
		const loggingExample = [
			'// Enable PJSIP logging (C)',
			'#include <pjlib.h>',
			'',
			'pj_log_set_level(5); // Set log verbosity (0-6)',
			'pj_log_set_decor(PJ_LOG_HAS_SENDER | PJ_LOG_HAS_TIME | PJ_LOG_HAS_NEWLINE);',
			'',
			'// Redirect log output',
			'pj_log_set_log_func(my_log_func);',
			'',
			'void my_log_func(int level, const char *buf, int len) {',
			'    // Custom log handler',
			'}'
		].join('\n');
		const troubleshooting = [
			'# Common PJSIP Debugging Tips',
			'- Set log level to 5 or 6 for verbose output',
			'- Check for missing dependencies in build output',
			'- Use Wireshark to inspect SIP traffic',
			'- Enable PJLIB debug macros for more details',
			'- Review error codes in pj_status_t and use pj_strerror()'
		].join('\n');
		vscode.window.showInformationMessage('PJSIP Debugging/Logging Guidance: See details in output panel.');
		const output = vscode.window.createOutputChannel('PJSIP Debug/Logging Guidance');
		output.clear();
		output.appendLine('Logging Example:');
		output.appendLine(loggingExample);
		output.appendLine('\nTroubleshooting Tips:');
		output.appendLine(troubleshooting);
		output.show();
	});
	context.subscriptions.push(debugLoggingDisposable);

	// Use the console to output diagnostic information (console.log) and errors (console.error)
	// This line of code will only be executed once when your extension is activated
	console.log('Congratulations, your extension "pjsip-development-assistant" is now active!');

	// The command has been defined in the package.json file
	// Now provide the implementation of the command with registerCommand
	// The commandId parameter must match the command field in package.json
	const helloDisposable = vscode.commands.registerCommand('pjsip-development-assistant.helloWorld', () => {
		vscode.window.showInformationMessage('Hello World from PJSIP Development Assistant!');
	});

	const docDisposable = vscode.commands.registerCommand('pjsip-development-assistant.openDocumentation', () => {
		vscode.env.openExternal(vscode.Uri.parse('https://docs.pjsip.org/en/latest/'));
		vscode.window.showInformationMessage('Opening PJSIP Documentation...');
	});
	context.subscriptions.push(helloDisposable);
	context.subscriptions.push(docDisposable);

	// Build System Guidance Command
	const buildGuidanceDisposable = vscode.commands.registerCommand('pjsip-development-assistant.buildSystemGuidance', () => {
	const cmake = `# Example CMakeLists.txt for PJSIP\n\nfind_package(PJSIP REQUIRED)\n\nadd_executable(myapp main.c)\ntarget_link_libraries(myapp PRIVATE \${PJSIP_LIBRARIES})\ntarget_include_directories(myapp PRIVATE \${PJSIP_INCLUDE_DIRS})`;
		const makefile = `# Example Makefile for PJSIP\n\nCFLAGS += -I/path/to/pjsip/include\nLDFLAGS += -L/path/to/pjsip/lib -lpjsip-ua -lpjsip-simple -lpjsip -lpjmedia -lpjmedia-codec -lpjmedia-videodev -lpjmedia-audiodev -lpjmedia -lpjlib-util -lpjlib\n\nmyapp: main.c\n\t$(CC) $(CFLAGS) main.c -o myapp $(LDFLAGS)`;
		vscode.window.showInformationMessage('PJSIP Build System Guidance: See details in output panel.');
		const output = vscode.window.createOutputChannel('PJSIP Build Guidance');
		output.clear();
		output.appendLine('CMake Example:');
		output.appendLine(cmake);
		output.appendLine('\nMakefile Example:');
		output.appendLine(makefile);
		output.show();
	});
	context.subscriptions.push(buildGuidanceDisposable);

	// Autocompletion for PJSIP functions
	const pjsipFunctions = [
		{
			label: 'pjsip_endpoint_create',
			kind: vscode.CompletionItemKind.Function,
			detail: 'Create a PJSIP endpoint',
			documentation: 'pjsip_endpoint_create(&cfg, &endpoint);'
		},
		{
			label: 'pjsip_cfg_default',
			kind: vscode.CompletionItemKind.Function,
			detail: 'Set default PJSIP config',
			documentation: 'pjsip_cfg_default(&cfg);'
		},
		{
			label: 'pjsip_regc_create',
			kind: vscode.CompletionItemKind.Function,
			detail: 'Create a PJSIP registration client',
			documentation: 'pjsip_regc_create(endpoint, &regc);'
		},
		{
			label: 'pjsip_inv_create_uac',
			kind: vscode.CompletionItemKind.Function,
			detail: 'Create a PJSIP INVITE session (UAC)',
			documentation: 'pjsip_inv_create_uac(endpoint, ... , &inv);'
		}
	];

	const completionProvider = vscode.languages.registerCompletionItemProvider([
		'c', 'cpp'
	], {
		provideCompletionItems(document, position) {
			return pjsipFunctions.map(fn => {
				const item = new vscode.CompletionItem(fn.label, fn.kind);
				item.detail = fn.detail;
				item.documentation = fn.documentation;
				return item;
			});
		}
	}, 'p'); // Trigger completion when typing 'p'

	context.subscriptions.push(completionProvider);
}

// This method is called when your extension is deactivated
export function deactivate() {}
