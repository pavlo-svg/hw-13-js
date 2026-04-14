const Transaction = {
  DEPOSIT: "deposit",
  WITHDRAW: "withdraw",
};
const { DEPOSIT, WITHDRAW } = Transaction;

const account = {
  balance: 1000,
  transactions: [],
  total: 0,

  createTransaction(amount, type) {
    return {
      id: (this.total += 1),
      type,
      amount,
    };
  },

  withdraw(amount) {
    if (amount > this.balance) {
      alert("Недостатньо коштів");
      return;
    } else if (amount === 0) {
      alert("Сума не може бути 0");
      return;
    }

    this.balance -= amount;

    const transaction = this.createTransaction(amount, WITHDRAW);
    this.transactions.push(transaction);
  },

  deposit(amount) {
    if (amount === 0) {
      alert("Сума не може бути 0");
      return;
    }

    this.balance += amount;

    const transaction = this.createTransaction(amount, DEPOSIT);
    this.transactions.push(transaction);
  },

  getBalance() {
    return this.balance;
  },

  getTransactionDetails(id) {
    for (const elem of this.transactions) {
      if (elem.id === id) {
        return elem;
      }
    }
    return "Нічого не знайдено";
  },

  getTransactionTotal(type) {
    let total = 0;
    for (const elem of this.transactions) {
      if (elem.type === type) {
        total += elem.amount;
      }
    }
    return total;
  },
};

account.withdraw(Number(prompt("Введіть число, на скільки хочете зняти")));
account.deposit(Number(prompt("Введіть число, на скільки хочете поповнити")));

console.log("Баланс:", account.getBalance());
console.log("Історія транзакцій:", account.transactions);
console.log("Сума поповнень:", account.getTransactionTotal(DEPOSIT));
console.log("Сума зняття:", account.getTransactionTotal(WITHDRAW));