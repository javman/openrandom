#!/usr/bin/env node
import { exec } from 'child_process';
import { readdir } from 'fs/promises';
import { join } from 'path';
import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';
const y = yargs(hideBin(process.argv));
y.command('open', 'opens a random number of files from the current directory and child directories', {
    quantity: {
        alias: 'q',
        describe: 'The number of files to open',
        type: 'number',
    },
    directory: {
        alias: 'p',
        describe: 'The path to open files from',
        type: 'string',
    },
}, async (argv) => {
    await openFiles(argv.quantity, argv.directory);
});
y.parse();
async function openFiles(quantity = 1, path = '.') {
    let files = await filesInDirectory(path);
    let fileCount = files.length;
    console.log(`Total files: ${fileCount}`);
    for (let i = 0; i < quantity; i++) {
        let randomIndex = Math.floor(Math.random() * fileCount);
        let randomFile = files[randomIndex];
        console.log(`Opening random file #${randomIndex + 1}: ${randomFile}`);
        exec(`open "${randomFile}"`, (error, stdout, stderr) => {
            if (error) {
                console.error(`exec error: ${error}`);
                return;
            }
            if (stdout) {
                console.log(`stdout: ${stdout}`);
            }
            if (stderr) {
                console.error(`stderr: ${stderr}`);
            }
        });
    }
}
async function filesInDirectory(path) {
    const entries = await readdir(path, { withFileTypes: true });
    // console.log(`Reading path: ${path}, found ${entries.length} entries`);
    var filePaths = [];
    for (let entry of entries) {
        if (entry.name.startsWith('.')) {
            continue;
        }
        if (entry.isDirectory()) {
            filePaths = filePaths.concat(await filesInDirectory(join(path, entry.name)));
        }
        else {
            filePaths.push(join(path, entry.name));
        }
    }
    return filePaths;
}
//# sourceMappingURL=index.js.map