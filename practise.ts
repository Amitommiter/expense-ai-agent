// let item: string = "Bus Ticket";
// let amount: number = 300;
// console.log("I bought", item, "for", amount);
interface Expense {
  item: string;
  amount: number;
  category: string;
}
let myexpense: Expense = {
  item: "bus Ticket",
  amount: 300,
  category: "Transport",
};
let coffeeExpense: Expense = {
  item: "Expresso",
  amount: 800,
  category: "Food",
};
let arrayExpense : Expense[] = [];
arrayExpense.push(myexpense);
arrayExpense.push(coffeeExpense);


console.log(myexpense.category);
