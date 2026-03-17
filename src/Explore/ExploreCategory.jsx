import { useEffect, useState } from "react";
function ExploreCategory ({sortBy = "name"}) {
        const [category, setCategories] = useState([]);

    //hämta in böckerna:
    function getCategories() {
        fetch(`https://app-sos100-booklibrary.azurewebsites.net/Category`)
        .then(response => response.json())
        .then(json => setCategories(json))
        .catch((error) => console.error("Fel vid hämtning:", error));
    }

    useEffect(() => {
        console.log("UseEffekt körs! :)")
        getCategories()
    }, []);

    return (
        <>
        {category
            .sort((a, b) => {
                if (sortBy === "id") return a.id - b.id
                return String(a[sortBy]).localeCompare(String(b[sortBy]))
            })
            .map(category => (
                <p key={category.id}>
                {category.name}</p>
            ))}
        </>
    );

}


export default ExploreCategory