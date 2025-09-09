// src/electron/export-electron.js

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Create __filename and __dirname since they're not defined in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Define the source folder (this script is in src/electron, so __dirname is the source)
const sourceFolder = __dirname;

// Define the destination folder: two levels up (project root) + "dist-electron"
const destinationFolder = path.join(__dirname, '..', '..', 'dist-electron');

// Function to recursively copy a folder's content
function copyFolderRecursiveSync(source, target) {
  // Create the target folder if it doesn't exist
  if (!fs.existsSync(target)) {
    fs.mkdirSync(target, { recursive: true });
    console.log(`Created folder: ${target}`);
  }

  // Read all items (files and subdirectories) from the source folder
  const items = fs.readdirSync(source, { withFileTypes: true });

  for (const item of items) {
    const sourcePath = path.join(source, item.name);
    const targetPath = path.join(target, item.name);

    if (item.isDirectory()) {
      // If the item is a directory, copy it recursively
      copyFolderRecursiveSync(sourcePath, targetPath);
    } else if (item.isFile()) {
      // If the item is a file, copy it directly
      fs.copyFileSync(sourcePath, targetPath);
      console.log(`Copied file: ${sourcePath} to ${targetPath}`);
    }
  }
}

// Execute the copy function
copyFolderRecursiveSync(sourceFolder, destinationFolder);

console.log(`Successfully copied all files from ${sourceFolder} to ${destinationFolder}`);
