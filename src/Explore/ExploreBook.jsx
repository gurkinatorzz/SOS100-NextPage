import BookManagement from "../Book/BookManagement";
import { useEffect, useState } from "react";
function ExploreBook ({sortBy = "title"}) {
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

    return (
        <>
        {bookWithDetails
            .sort((a, b) => {
                if (sortBy === "id") return a.id - b.id
                return String(a[sortBy]).localeCompare(String(b[sortBy]))
            })
            .map(book => (
                <p key={book.id}>
                {book.title}</p>
            ))}
        </>
    );

}


export default ExploreBook