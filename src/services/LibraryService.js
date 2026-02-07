class LibraryService {
    constructor() {
        this.books = [];
        this.members = [];
        this.transactions = [];
    }

    addBook(book) {
        this.books.push(book);
    }

    registerMember(member) {
        this.members.push(member);
    }

    borrowBook(member, book) {
        member.borrowBook(book);
        this.transactions.push({ member, book });
    }

    returnBook(member, book) {
        member.returnBook(book);
    }
}

module.exports = LibraryService;
