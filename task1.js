let n = 5; 

for (let i = 1; i <= n; i++) {
    let str = "";
    for (let j = 1; j <= i; j++) {
        if (i === n || j === 1 || j === i) {
            str += "* ";
        } else {
            str += "  ";
        }
    }
    console.log(str);
}
