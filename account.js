class Account {
  #available_amount = 0;
  #name;

  constructor(name) {
    this.#name = name;
  }

  deposit(amount) {
    if (amount > 0) {
      this.#available_amount += amount;
      return "The transaction was completed successfully.";
    }
    return "It's impossible to make that transaction.";
  }

  withdraw(amount) {
    if (amount > 0 && amount <= this.#available_amount) {
      this.#available_amount -= amount;
      return "Transaction completed";
    }
    if (amount < 0) {
      return "Invalid transaction: amount ≤ 0";
    }
    if (amount > this.#available_amount) {
      return "Transaction failed: insufficient funds.";
    }
  }

  available_amount() {
    return this.#available_amount;
  }

  getName() {
    return this.#name;
  }
  setName(name) {
    this.#name = name;
  }
}

const account1 = new Account("Belony Francois");
const account2 = new Account("John Max");

console.log(account1.deposit(10));
console.log(account1.available_amount());
console.log(account1.deposit(5));
console.log(account1.available_amount());
console.log(account1.deposit(-2));
console.log(account1.available_amount());
console.log(account1.withdraw(-2));
console.log(account1.available_amount());
console.log(account1.withdraw(15));
console.log(account1.available_amount());
