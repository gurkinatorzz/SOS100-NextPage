import BookManagement from "../Book/BookManagement";
import { useEffect, useState } from "react";
function ExploreAuthor ({sortBy = "name"}) {
        const [Authors, setAuthors] = useState([]);

    //hämta in böckerna:
    function getAuthor() {
        fetch(`https://app-sos100-booklibrary.azurewebsites.net/Author`)
        .then(response => response.json())
        .then(json => setAuthors(json))
        .catch((error) => console.error("Fel vid hämtning:", error));
    }

    useEffect(() => {
        console.log("UseEffekt körs! :)")
        getAuthor()
    }, []);

    return (
        <>
        {Authors
            .sort((a, b) => {
                if (sortBy === "id") return a.id - b.id
                return String(a[sortBy]).localeCompare(String(b[sortBy]))
            })
            .map(author => (
                <p key={author.id}>
                {author.name}</p>
            ))}
        </>
    );

}


export default ExploreAuthor