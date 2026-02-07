class Transaction {
    constructor(book, member) {
        this.book = book;
        this.member = member;
        this.date = new Date();
    }
}

module.exports = Transaction;
