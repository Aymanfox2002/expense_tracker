import fs from "fs/promises";
import { paths } from "../config/index.ts";

const { dataDir, dataFile } = paths;

export default async function checkDataDir() {
  console.log("fire checkDataDir ✅");
  try {
    const data = await fs.access(dataDir);
  } catch (error) {
    await fs.mkdir(dataDir);
    console.log("create dataDir ✔️");

    await fs.writeFile(dataFile, "[]");
    console.log("init dataFile ✔️");
  }
}
