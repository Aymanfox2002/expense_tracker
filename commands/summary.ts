import fs from "fs/promises";
import { paths } from "../config/index.ts";
import checkDataDir from "../utils/checkDataDir.ts";

interface ExpenseProps {
  id: number;
  date: Date;
  description: string;
  amount: number;
}
const { dataFile } = paths;

/**
 *
 * This function calculates and displays the total expenses. If a month is provided, it calculates the total expenses for that specific month of the current year. It reads the expense data from a file, processes it, and handles any potential errors that may occur during file access or data parsing.
 * @param {number} [month] - An optional parameter representing the month (1-12) for which to calculate the total expenses. If not provided, it calculates the total expenses for all months.
 * @returns {Promise<void>} - A promise that resolves when the summary has been calculated and displayed. The function does not return any value, but it logs the total expenses to the console.
 *
 */
async function summary(month?: number): Promise<void> {
  console.log("fire summary ✅");

  // it ensures that the month value is an integer
  if (month) {
    month = Math.floor(month);
  }
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  try {
    await fs.access(dataFile);
    const expenseData = await fs.readFile(dataFile, "utf-8");
    const parsedExpenseData = JSON.parse(expenseData);

    /**
     * The function iterates through the parsed expense data and calculates the total expenses.
     *  If a month is provided, it checks each expense's date against the specified month and adds the amount to the total if it matches.
     *  Finally, it logs the total expenses to the console, either for the specified month or for all months if no month is provided.
    */
    let total = 0;
    if (month) {
      parsedExpenseData.forEach((ele) => {
        const date = new Date(ele.date);
        month === date.getMonth() + 1 && (total += ele.amount);
      });
      console.log(`Total expenses for ${months[month - 1]}: $${total}`);
      return;
    }

    parsedExpenseData.forEach((ele) => {
      total += ele.amount;
    });
    console.log(`Total expenses: $${total}`);
  } catch (error) {
    checkDataDir();
    console.log(error);
  }
}

export default summary;
