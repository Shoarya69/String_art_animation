// paste your txt content as string
const txt = `
0, 124, 2, 123, 282, 122, 280, 121, 277, 120
`; // full text yaha paste karna

const numbers = txt
  .split(",")
  .map(n => n.trim())
  .filter(n => n !== "")
  .map(Number);

const connections = [];

for (let i = 0; i < numbers.length; i += 2) {
  connections.push([numbers[i], numbers[i + 1]]);
}

console.log(connections);
