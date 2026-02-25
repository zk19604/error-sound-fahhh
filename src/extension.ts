import * as vscode from 'vscode';
import * as path from 'path';
import sound from 'sound-play';

let lastErrorCount = 0;

export function activate(context: vscode.ExtensionContext) {
    const soundPath = context.asAbsolutePath(
        path.join('media', 'sound.mp3')
    );

    const diagnosticListener = vscode.languages.onDidChangeDiagnostics(() => {
        const currentErrors = getErrorCount();

        if (currentErrors > lastErrorCount) {
            sound.play(soundPath).catch(console.error);
        }

        lastErrorCount = currentErrors;
    });

    context.subscriptions.push(diagnosticListener);
}

function getErrorCount(): number {
    let count = 0;
    for (const [, diagnostics] of vscode.languages.getDiagnostics()) {
        count += diagnostics.filter(
            d => d.severity === vscode.DiagnosticSeverity.Error
        ).length;
    }
    return count;
}

export function deactivate() {}