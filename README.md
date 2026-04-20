["# Expense Tracker](https://roadmap.sh/projects/expense-tracker)

## 📋 Overview

**Expense Tracker** is a lightweight, command-line interface (CLI) application designed to help you manage and track your personal expenses efficiently. Built with TypeScript and Commander.js, it provides a simple yet powerful way to record, view, update, and analyze your spending habits without the complexity of a full-featured accounting software.

---

## 🎯 What the App Does

The Expense Tracker app allows you to:

- **Add Expenses**: Record new expenses with a description and amount
- **View All Expenses**: List all recorded expenses with their details (ID, date, description, amount)
- **Get Summaries**: View expense summaries for a specific month or all expenses combined
- **Update Expenses**: Modify the description or amount of an existing expense
- **Delete Expenses**: Remove unwanted expense records from your data

All expenses are automatically timestamped and assigned a unique ID for easy tracking and management. Data is persisted in a JSON file, so your expense history is preserved between sessions.

---

## 🛠️ Tech Stack & Libraries

This project is built with modern web technologies:

- **Language**: TypeScript (v5.6.0+)
- **CLI Framework**: [Commander.js](https://github.com/tj/commander.js) (v14.0.3) - A complete solution for Node.js command-line interfaces
- **Runtime**: Node.js (ES Modules enabled)
- **Type Definitions**: @types/node (v25.6.0) for Node.js type support
- **Data Storage**: JSON file-based storage (local file system)
- **Package Manager**: npm

### Key Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `commander` | ^14.0.3 | CLI argument parsing and command handling |
| `@types/node` | ^25.6.0 (dev) | TypeScript type definitions for Node.js APIs |

---

## 📦 Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Aymanfox2002/expense_tracker.git
   cd expense_tracker
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Compile TypeScript** (if needed):
   ```bash
   npx tsc
   ```

---

## 🚀 Usage Guide

### Running the Application

To run the expense tracker, use:
```bash
node app.ts [command] [options]
```

Or if you prefer to use TypeScript directly:
```bash
npx ts-node app.ts [command] [options]
```

---

### Commands Reference

#### 1. **Add an Expense**

Add a new expense to your tracker.

```bash
node app.ts add --description "<description>" --amount <number>
```

**Options**:
- `--description <text>` (required): A description of the expense
- `--amount <number>` (required): The expense amount (supports decimals)

**Example**:
```bash
node app.ts add --description "Grocery shopping" --amount 45.50
node app.ts add --description "Gas" --amount 60
node app.ts add --description "Restaurant dinner" --amount 32.99
```

**Output**:
```
✅ Expense added successfully!
```

---

#### 2. **List All Expenses**

View all your recorded expenses in a formatted list.

```bash
node app.ts list
```

**Example Output**:
```
All Expenses:
ID | Date                 | Description            | Amount
---|----------------------|------------------------|-------
1  | 2026-04-20T10:30:00Z | Grocery shopping       | $45.50
2  | 2026-04-20T11:15:00Z | Gas                    | $60.00
3  | 2026-04-20T14:45:00Z | Restaurant dinner      | $32.99
```

---

#### 3. **View Summary**

Get a summary of your expenses for a specific month or all expenses combined.

```bash
node app.ts summary [--month <number>]
```

**Options**:
- `--month <number>` (optional): The month number (1-12, for current year). If not provided, shows total of all expenses.

**Examples**:
```bash
# View total expenses for all time
node app.ts summary

# View expenses for April (month 4)
node app.ts summary --month 4

# View expenses for December (month 12)
node app.ts summary --month 12
```

**Example Output**:
```
Summary for April 2026:
Total Expenses: $138.49
Number of Records: 3
Average Expense: $46.16
```

---

#### 4. **Update an Expense**

Modify the description or amount of an existing expense.

```bash
node app.ts update <id> [--description <text>] [--amount <number>]
```

**Arguments**:
- `<id>` (required): The ID of the expense to update

**Options**:
- `--description <text>` (optional): New description for the expense
- `--amount <number>` (optional): New amount for the expense

**Examples**:
```bash
# Update only the description
node app.ts update 1 --description "Weekly groceries"

# Update only the amount
node app.ts update 2 --amount 75.50

# Update both description and amount
node app.ts update 3 --description "Dinner at restaurant" --amount 45.00
```

---

#### 5. **Delete an Expense**

Remove an expense record from your tracker.

```bash
node app.ts delete <id>
```

**Arguments**:
- `<id>` (required): The ID of the expense to delete

**Examples**:
```bash
# Delete expense with ID 1
node app.ts delete 1

# Delete expense with ID 3
node app.ts delete 3
```

---

## 📁 Project Structure

```
expense_tracker/
├── app.ts                 # Main CLI application file
├── package.json          # Project dependencies and metadata
├── tsconfig.json         # TypeScript configuration
├── README.md             # This file
├── commands/             # Command implementations
│   ├── add.ts           # Add expense command
│   ├── list.ts          # List all expenses command
│   ├── summary.ts       # Generate summary command
│   ├── update.ts        # Update expense command
│   └── delete.ts        # Delete expense command
├── config/              # Configuration files
│   └── index.ts         # App configuration (paths, settings)
├── utils/               # Utility functions
│   ├── checkDataDir.ts  # Ensures data directory exists
│   └── getData.ts       # Retrieves expense data
└── data/                # Data storage
    └── data.json        # JSON file storing expense records
```

