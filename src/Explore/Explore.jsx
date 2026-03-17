import "./Explore.css";
import ExploreBook from "./ExploreBook";
import ExploreAuthor from "./ExploreAuthor";
import ExploreCategory from "./ExploreCategory";

function Explore() {
  return (
    <div className="exploreContainer">
        <div className="exploreTitle">
            <h1>Utforska arkivet</h1>
        </div>
    <div className="exploreBooks">
        <h1>Böcker</h1>
        <ExploreBook/>
      </div>
      <div className="exploreAuthors">
        <h1>Författare</h1>
        <ExploreAuthor/>
      </div>
      <div className="exploreCategories">
        <h1>Kategorier</h1>
        <ExploreCategory/>
      </div>
    </div>
  );
}

export default Explore;
