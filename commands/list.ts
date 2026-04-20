import fs from "fs/promises";
import { paths } from "../config/index.ts";

const { dataFile } = paths;

/**
 * This function reads the expense data from a JSON file and displays it in a table format. If the file is empty, it informs the user and exits. If the file does not exist, it catches the error and logs an appropriate message.
 * @returns {Promise<void>} A promise that resolves when the operation is complete.
 */
async function list() {
  console.log("fire list ✅");
  try {
    const expenseData = await fs.readFile(dataFile, "utf-8");
    const parsedExpenseData = JSON.parse(expenseData);
    if (parsedExpenseData.length === 0) {
      console.log("The file is empty!");
      process.exit(0);
    }
    console.table(parsedExpenseData);
  } catch (error) {
    console.error("file ", dataFile, " isn't exist");
  }
}

export default list;
