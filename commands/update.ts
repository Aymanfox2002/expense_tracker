import fs from "fs/promises";
import getData from "../utils/getData.ts";
import { paths } from "../config/index.ts";

const { dataFile } = paths;
async function update(id: number, desc?: string, amount?: number) {

  console.log("fire update ✅");
  let data = await getData();
  let isExist = false;
  if (desc || amount) {
    try {
      data.forEach((ele) => {
        if (ele.id === id) {
          ele.description = desc || ele.description;
          ele.amount = amount || ele.amount;
          ele.date = new Date();
          isExist = true;
        }
      });
      if (!isExist) {
        console.error(`❌ id number ${id} is not exist`);
        process.exit(1);
      }
      await fs.writeFile(dataFile, JSON.stringify(data, null, 2));
    } catch (error) {
      console.error(error);
    }
  } else {
    console.error("you should enter at least one of --description or --amount");
    process.exit(1);
  }
}

export default update;
