// fileSystem.js
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

// fix __dirname in ES6
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Define paths
const folderPath = path.join(__dirname, 'data');
const filePath = path.join(folderPath, 'info.txt');

// Create folder
await fs.mkdir(folderPath, { recursive: true });
console.log("✅ Folder created");

// Write file
await fs.writeFile(filePath, "Welcome to Node.js File System!");
console.log("✅ File written");

// Append file
await fs.appendFile(filePath, "\nKeep practicing with fs module.");
console.log("✅ File updated");

// Read file
const content = await fs.readFile(filePath, 'utf8');
console.log("📄 File content:\n", content);

// Delete file
await fs.unlink(filePath);
console.log("🗑️ File deleted");

// Remove folder
await fs.rmdir(folderPath);
console.log("🧹 Folder removed");
