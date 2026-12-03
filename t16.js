// 1

const bookArray = [
    {id: 1, title: "Kirja-1", author: "Kalle", isbn: "12345"},
    {id: 2, title: "Kirja-2", author: "Roope", isbn: "234562"},
    {id: 3, title: "Kirja-3", author: "Hannu", isbn: "345678"},
]
// 2
console.log(typeof bookArray);
// 3
console.log(bookArray);
// 4
console.log(bookArray[0]);
// 5
console.log(bookArray[0].title);
// 6
console.log(bookArray.length);
// 7
for (let i = 0; i < bookArray.length; i++) {
    console.log(bookArray[i].title);
}