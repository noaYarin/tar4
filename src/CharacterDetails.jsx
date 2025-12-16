import { useParams } from "react-router-dom";
import { characters } from "./data";

const CharacterDetails = () => {
  const { characterId } = useParams();
  const foundedCharacter = characters.find(
    (character) => character.id === parseInt(characterId)
  );
  const sideColor = foundedCharacter?.side == "Dark" ? "red" : "blue";

  return !foundedCharacter ? (
    <div>
      <p>Character not found</p>
    </div>
  ) : (
    <div style={{ color: sideColor }}>
      <p>ID :{foundedCharacter.id}</p>
      <p>Name :{foundedCharacter.name}</p>
      <p>Role :{foundedCharacter.role}</p>
    </div>
  );
};

export default CharacterDetails;
