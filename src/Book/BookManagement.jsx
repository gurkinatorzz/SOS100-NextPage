import { useEffect, useState } from "react";
import Book from "./Book.jsx"

function BookManagement ({sortBy = "title", searchTerm = ""}) {

    const [bookWithDetails, setBookWithDetails] = useState([]);

    //hämta in böckerna:
    function getBookWithDetails() {
        fetch(`https://app-sos100-booklibrary.azurewebsites.net/Book/with-details`)
        .then(response => response.json())
        .then(json => setBookWithDetails(json))
        .catch((error) => console.error("Fel vid hämtning:", error));
    } 

    useEffect(() => {
        console.log("UseEffekt körs! :)")
        getBookWithDetails()
    }, []);

    const filteredBooks = bookWithDetails.filter((book) => {
        const search = searchTerm.toLowerCase();

        return (
            book.title.toLowerCase().includes(search) ||
            book.author.toLowerCase().includes(search) ||
            book.category.toLowerCase().includes(search) ||
            book.year.toString().includes(search)
        );
    });

    const sortedBooks = [...filteredBooks].sort((a, b) => {
        switch (sortBy) {
            case "latest":
                return b.id - a.id;

            case "oldest":
                return a.id - b.id;

            case "title":
                return a.title.localeCompare(b.title, "sv");

            case "titleReversed":
                return b.title.localeCompare(a.title, "sv");

            case "author":
                return a.author.localeCompare(b.author, "sv");
            
            case "category":
                return a.category.localeCompare(b.category, "sv");

            case "year":
                return b.year - a.year;

            case "yearReversed":
                return a.year - b.year;
        }
    });

    return (

        <>
        {sortedBooks
            .map(book => (
                <Book
                key={book.id}
                title={book.title}
                year={book.year}
                author={book.author}
                category={book.category}
                />
            ))}

        </>
    );

}

export default BookManagement