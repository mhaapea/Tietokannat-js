//  asennettava prompt-sync kirjasto - npm install prompt-sync

prompt = require('prompt-sync')();

// 1
function comparer() {
    const input1 = parseFloat(prompt("Anna luku: "));
    const input2 = parseFloat(prompt("Anna toinen luku: "));

    if (input1 > input2) {
        console.log(input1, " on suurempi kuin ", input2);
    } else {
        console.log(input2, " on suurempi kuin ", input1);
    }
}
// testi
comparer();
// 2
function palindromer() {
    const input = prompt("Anna sana: ");
    for (let i = 0; i < input.length; i++) {
        if (input[i] !== input[input.length - i - 1]) {
            console.log(input, " ei ole palindromi");
            // lopetetaan funktio jos ei ole palindromi
            return;
        }
    }
    console.log(input, " on palindromi");
}
// testi
palindromer();