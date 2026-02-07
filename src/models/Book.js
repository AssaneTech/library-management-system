class Book {
    constructor(id, title, author) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.status = "Available";
    }

    issue() {
        if (this.status === "Available") {
            this.status = "Issued";
        }
    }

    returnBook() {
        this.status = "Available";
    }
}

module.exports = Book;
