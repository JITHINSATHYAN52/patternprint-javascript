let n = 6; // height of pyramid
let pyramid = "";

for (let i = 1; i <= n; i++) {
    // spaces before stars
    pyramid += " ".repeat(n - i);

    // stars and spaces inside
    for (let j = 1; j <= (2 * i - 1); j++) {
        if (i === 1 || i === n || j === 1 || j === (2 * i - 1)) {
            pyramid += "*";
        } else {
            pyramid += " ";
        }
    }

    pyramid += "\n";
}

console.log(pyramid);

