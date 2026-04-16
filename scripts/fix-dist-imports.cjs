/*
----------------------------

THIS FILE IS ONLY NEEDED DURING BUILD `pnpm build`,
BUILDING CONVERTS THE TYPESCRIPT TO JAVASCRIPT WHICH MAKES THE BOT RUN FASTER ON LINUX
USE `pnpm dev` INSTEAD TO WORK IN DEVELOPMENT (ON WINDOWS)

----------------------------
*/

const fs = require('fs');
const path = require('path');

const distDir = path.join(process.cwd(), 'dist');

function walk(dir) {
    const results = [];
    const list = fs.readdirSync(dir);
    for (const file of list) {
        const full = path.join(dir, file);
        const stat = fs.statSync(full);
        if (stat && stat.isDirectory()) {
            results.push(...walk(full));
        } else if (stat && stat.isFile() && full.endsWith('.js')) {
            results.push(full);
        }
    }
    return results;
}

function fixFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    let changed = false;

    // Match import/export from '...'
    content = content.replace(/([\n\r\t\s;,]*?(?:import|export)[^'"\n]*?from\s*)(['"])(\.\/?[^'"\)]+?)\2/g, (m, pre, q, spec) => {
        if (path.extname(spec)) return m; // already has extension
        const resolved = path.resolve(path.dirname(filePath), spec + '.js');
        if (fs.existsSync(resolved)) {
            changed = true;
            return pre + q + spec + '.js' + q;
        }
        return m;
    });

    // Match dynamic import('...')
    content = content.replace(/(import\s*\(\s*)(['"])(\.\/?[^'"\)]+?)\2(\s*\))/g, (m, pre, q, spec, post) => {
        if (path.extname(spec)) return m;
        const resolved = path.resolve(path.dirname(filePath), spec + '.js');
        if (fs.existsSync(resolved)) {
            changed = true;
            return pre + q + spec + '.js' + q + post;
        }
        return m;
    });

    if (changed) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log('Fixed imports in', path.relative(process.cwd(), filePath));
    }
}

if (!fs.existsSync(distDir)) {
    console.error('dist directory not found, skipping import fix');
    process.exit(0);
}

const files = walk(distDir);
for (const f of files) fixFile(f);
console.log('Import fixer finished.');
