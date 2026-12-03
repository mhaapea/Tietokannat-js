// 2-3
const book = {bookArray: [
    {id: 1, title: "Kirja-1", author: "Kalle", isbn: "12345"},
    {id: 2, title: "Kirja-2", author: "Roope", isbn: "234562"},
    {id: 3, title: "Kirja-3", author: "Hannu", isbn: "345678"},
]}
// 4
function getAllBooks() {
    console.log(book.bookArray);
}

function getOneBook(x) {
    console.log(book.bookArray[x]);
}

function addBook(id, title, author, isbn) {
    book.bookArray.push(
        {id: id, title: title, author: author, isbn: isbn}
    )
    console.log("New Array: ", book.bookArray);
}
// 5 testausta varten funktiokutsut
getAllBooks();
getOneBook(1);
addBook(4, "Kirja-4", "Matti", "456789");
/*
    Käytin book.bookArray this. sijasta koska tällä testit toimii
*/