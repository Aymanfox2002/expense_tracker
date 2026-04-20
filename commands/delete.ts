import fs from "fs/promises";
import getData from "../utils/getData.ts";
import { paths } from "../config/index.ts";

const { dataFile } = paths;
async function remove(id: number) {

  console.log("fire delete ✅");
  let data = await getData();
  let isExist = false;
  
    try {
      data.forEach((ele, i) => {
        if (ele.id === id) {
         data.splice(i, 1)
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
   
}

export default remove;
