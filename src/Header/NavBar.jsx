import { Link } from "react-router";

function NavBar(props) {
  
        const style = {
        color: props.textColor
    }
  
    return (

    <nav className="navBar" style={style}>
      <h1><Link className="linkReset" to="/">NextPage™</Link></h1>
      <ul>
        <li>
          <p><Link className="linkReset" to="/Library">Böcker</Link></p>
        </li>
        <li>
          <p>Författare</p>
        </li>
        <li>
          <p>Kategorier</p>
        </li>
        <li>
          <p>Logga in</p>
        </li>
      </ul>
    </nav>
  );
}

export default NavBar;
