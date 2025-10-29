// https://byby.dev/js-slugify-string
const slugify = function (str) {
  return String(str)
    .normalize('NFKD') // split accented characters into their base characters and diacritical marks
    .replace(/[\u0300-\u036f]/g, '') // remove all the accents, which happen to be all in the \u03xx UNICODE block.
    .trim() // trim leading or trailing whitespace
    .toLowerCase() // convert to lowercase
    .replace(/[^a-z0-9 -]/g, '') // remove non-alphanumeric characters
    .replace(/\s+/g, '-') // replace spaces with hyphens
    .replace(/-+/g, '-'); // remove consecutive hyphens
};

module.exports = async function (params) {
  const currentFile = params.app.workspace.getActiveFile();
  
  if (currentFile && currentFile.parent) {
    const folderName = currentFile.parent.name;
    const slug = slugify(folderName);
    
    if (slug !== folderName) {
      const oldFolderPath = currentFile.parent.path;
      const newFolderPath = oldFolderPath.replace(folderName, slug);
      
      // Create new folder
      await params.app.vault.createFolder(newFolderPath);
      
      // Move all files from old folder to new folder
      const filesToMove = params.app.vault.getFiles().filter(file => 
        file.path.startsWith(oldFolderPath + '/')
      );
      
      for (const file of filesToMove) {
        const newFilePath = file.path.replace(oldFolderPath, newFolderPath);
        await params.app.fileManager.renameFile(file, newFilePath);
      }
      
      // Delete old folder
      await params.app.vault.delete(currentFile.parent, true);
    }
  }
};
