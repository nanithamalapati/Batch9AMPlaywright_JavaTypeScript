let n = 5; // Size of the square
let pattern = "";

for (let i = 0; i < n; i++) { // Outer loop for rows
  for (let j = 0; j < n; j++) { // Inner loop for columns
    // Check if the current position is on the border
    if (i === 0 || i === n - 1 || j === 0 || j === n - 1) {
      pattern += "*";
    } else {
      pattern += " "; // Print a space for the hollow part
    }
  }
  pattern += "\n"; // Newline after each row
}

console.log(pattern);
