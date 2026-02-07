const Book = require("./models/Book");
const Member = require("./models/Member");
const LibraryService = require("./services/LibraryService");

const library = new LibraryService();

const book1 = new Book(1, "JavaScript Basics", "John Doe");
const member1 = new Member(1, "Assane");

library.addBook(book1);
library.registerMember(member1);

library.borrowBook(member1, book1);

console.log(member1.borrowedBooks);
