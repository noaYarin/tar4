import { Link } from "react-router-dom";
import { characters } from "./data";

const Characters = () => {
  return (
    <div>
      <ul>
        {characters.map((character) => (
          <li key={character.id}>
            <Link to={`./${character.id}`}>{character.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Characters;
