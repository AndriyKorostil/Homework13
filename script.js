const user = {
  name: 'Mango',
  age: 20,
  hobby: 'reading',
  premium: true
};

// додаємо поле
user.mood = 'happy';

// замінюємо значення
({ hobby: user.hobby, premium: user.premium } = { hobby: 'skydiving', premium: false });

// вивід ключ:значення
for (const key of Object.keys(user)) {
  const { [key]: value } = user;
  console.log(`${key}: ${value}`);
}


function countProps(obj) {
  const { length } = Object.keys(obj);
  return length;
}

console.log(countProps({ name: 'Mango', age: 2 })); // 2
console.log(countProps({})); // 0


function findBestEmployee(employees) {
  let bestName = '';
  let maxTasks = 0;

  for (const [name, tasks] of Object.entries(employees)) {
    if (tasks > maxTasks) {
      maxTasks = tasks;
      bestName = name;
    }
  }
  return bestName;
}

console.log(findBestEmployee({ ann: 29, david: 35, helen: 1, lorence: 99 })); // lorence


function countTotalSalary(employees) {
  let total = 0;
  for (const salary of Object.values(employees)) {
    total += salary;
  }
  return total;
}

console.log(countTotalSalary({ mango: 100, poly: 150, alfred: 80 })); // 330


function calculateTotalPrice(allProducts, productName) {
  let total = 0;

  for (const { name, price, quantity } of allProducts) {
    if (name === productName) {
      total = price * quantity;
    }
  }

  return total;
}


const Transaction = {
  DEPOSIT: 'deposit',
  WITHDRAW: 'withdraw',
};

const account = {
  balance: 0,
  transactions: [],

  createTransaction(amount, type) {
    return { id: Date.now(), amount, type };
  },

  deposit(amount) {
    this.balance += amount;
    const transaction = this.createTransaction(amount, Transaction.DEPOSIT);
    this.transactions.push(transaction);
  },

  withdraw(amount) {
    if (amount > this.balance) {
      console.log('Недостатньо коштів для зняття.');
      return;
    }
    this.balance -= amount;
    const transaction = this.createTransaction(amount, Transaction.WITHDRAW);
    this.transactions.push(transaction);
  },

  getBalance() {
    return this.balance;
  },

  getTransactionDetails(id) {
    const transaction = this.transactions.find(({ id: tId }) => tId === id);
    return transaction ?? null;
  },

  getTransactionTotal(type) {
    let sum = 0;
    for (const { amount, type: tType } of this.transactions) {
      if (tType === type) sum += amount;
    }
    return sum;
  },
};

// тестування
account.deposit(1000);
account.withdraw(300);
account.deposit(500);

console.log('Баланс:', account.getBalance()); // 1200
console.log('Всі транзакції:', account.transactions);
console.log('Сума депозитів:', account.getTransactionTotal(Transaction.DEPOSIT));
console.log('Сума зняття:', account.getTransactionTotal(Transaction.WITHDRAW));
