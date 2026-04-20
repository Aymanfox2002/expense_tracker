import { Command } from "commander";
import add from "./commands/add.ts";
import summary from "./commands/summary.ts";
import list from "./commands/list.ts";
import update from "./commands/update.ts";
import remove from "./commands/delete.ts";
const program = new Command();

// Set up the CLI commands and options
program
  .name("expense_tracker")
  .description("A simple CLI built with Commander")
  .version("1.0.0");

// Define the 'add' command with required options
program
  .command("add")
  .description("You can add an expense with a description and amount")
  .option("--description <text>", "add a description for an expense")
  .option("--amount <number>", "the value of the expense")
  .action((options) => {
    if (!options.description || !options.amount) {
      console.error("both --description and --amount are required");
      process.exit(1);
    }

    let amount = parseFloat(options.amount);
    let description = options.description;

    if (isNaN(amount)) {
      console.error("--amount must be a valid number");
      process.exit(1);
    }
    add(description, amount);
  });

// Define the 'list' command to view all expenses
program
  .command("list")
  .description("to view all expenses")
  .action(() => {
    list();
  });

// Define the 'summary' command with an optional month parameter
program
  .command("summary")
  .description(
    "view a summary of all expenses or specific month (of current year)",
  )
  .option("--month [number]", "The number corresponding to the month")
  .action((options) => {
    let month = parseFloat(options.month);

    if (month < 1 || month > 12) {
      console.error("--month value must be between '1' and '12'");
      process.exit(1);
    }

    summary(month);
  });

// Define the 'update' command with an 2 optional --description and --amount
program
  .command("update")
  .description("To update an expense or amount")
  .argument("<id>", "The expense ID")
  .option("--description [string]", "update description")
  .option("--amount [number]", "update amount")
  .action((name, options) => {
    let id = parseInt(name);
    let description = options.description;
    let amount = parseInt(options.amount);
    update(id, description, amount);
  });

// Define the 'delete' command with an 1 optional --id
program
  .command("delete")
  .description("To delete specific expense")
  .argument("<id>", "The expense ID")
  .action((name) => {
    let id = parseInt(name);
    remove(id);
  });

program.parse();
