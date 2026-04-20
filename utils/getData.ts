import fs from "fs/promises";
import { paths } from "../config/index.ts";

const { dataFile } = paths;

async function getData() {
  try {
    const expenseData = await fs.readFile(dataFile, "utf-8");
    const parsedExpenseData = JSON.parse(expenseData);
    return parsedExpenseData;
  } catch (error) {
    console.log(error);
    return [];
  }
}

export default getData;
