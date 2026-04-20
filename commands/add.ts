import fs from "fs/promises";
import { paths } from "../config/index.ts";
import checkDataDir from "../utils/checkDataDir.ts";


interface ExpenseProps {
id: number,
date: Date,
description: string
amount: number
}


const { dataFile } = paths;
async function idGen() {
  console.log("fire idGen ✅");
  try {
    const expensesData = await fs.readFile(dataFile, "utf-8");
    const parseData = JSON.parse(expensesData);
    const id = parseData[parseData.length - 1].id + 1;
    return id;
  } catch (error) {
    return 0;
  }
}

async function add(description: string, amount: number) {
  console.log("fire add ✅");

  checkDataDir();
  const id = await idGen();

  const newExpense:ExpenseProps = {
    id: id,
    date: new Date(),
    description: description,
    amount: amount,
  };

  try {
    const oldData = await fs.readFile(dataFile, "utf-8");
    const parseOldData = JSON.parse(oldData);
    const allData = [...parseOldData, newExpense];
    await fs.writeFile(dataFile, JSON.stringify(allData, null, 2));
  } catch (error) {
    console.log(error);
  }
}

export default add;
