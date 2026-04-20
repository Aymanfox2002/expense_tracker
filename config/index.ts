import path from "path";

const root = process.cwd();
const dataDir = path.join(root, "data");
const dataFile = path.join(root, "data", "data.json");

export const paths = {
    root: root,
    dataDir: dataDir,
    dataFile: dataFile
}

