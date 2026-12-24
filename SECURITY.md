# Security policy

## Supported versions

Only the latest release receives fixes.

| Version | Supported |
| --- | --- |
| 0.x (latest) | yes |
| older | no |

## Reporting a vulnerability

Please do not open a public issue. Report it privately through GitHub: on the repository page, open **Security → Report a vulnerability**.

Include what you found, how to reproduce it, and the versions of awilix-graph, awilix and Node.js.

This is a project maintained in spare time. You can expect a first answer within 7 days. A fix is released as soon as it is ready, and the advisory is published once users can upgrade.

## What counts

awilix-graph reads container files and writes graphs. It touches the network only in two documented cases: the HTML report loads vis-network from jsDelivr, and `--open` sends the graph to mermaid.live or GraphvizOnline in the URL. Please report privately anything that makes it **run code it should not**: `analyzeContainerFile()` and the CLI parse the file with the TypeScript Compiler API and must not execute it, while `inspectContainer()` runs factories and constructors by design. Also report output that can inject markup or script into the HTML report (`--format html`) from registration names or file contents.
