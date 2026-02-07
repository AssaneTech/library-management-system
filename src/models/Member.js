class Member {
    constructor(id, name) {
        this.id = id;
        this.name = name;
        this.borrowedBooks = [];
    }

    borrowBook(book) {
        if (book.status === "Available") {
            book.issue();
            this.borrowedBooks.push(book);
        }
    }

    returnBook(book) {
        const index = this.borrowedBooks.indexOf(book);
        if (index !== -1) {
            book.returnBook();
            this.borrowedBooks.splice(index, 1);
        }
    }
}

module.exports = Member;
