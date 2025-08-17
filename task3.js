const CENTER = 9;                // max stars in the middle row (your image shows 9)
let out = "";

// upper half + middle
for (let i = 1; i <= CENTER; i++) {
  out += " ".repeat(CENTER - i) + "* ".repeat(i) + "\n";
}
// lower half
for (let i = CENTER - 1; i >= 1; i--) {
  out += " ".repeat(CENTER - i) + "* ".repeat(i) + "\n";
}

console.log(out);
