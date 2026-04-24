import { useSelector } from "react-redux";

export function MainInfoRight() {
  const searchFilm = useSelector((store) => store.movies.searchFilm);
  const aboutInfo = searchFilm.film?.aboutInfo || [];
  return (
    <div className="main__info-right">
      <p>About</p>
      <div className="main__info-rigth-info">
        <div>
          <p>Type:</p>
          <p>{aboutInfo[0] || ""}</p>
        </div>
        <div>
          <p>Director:</p>
          <p>{aboutInfo[1] || ""}</p>
        </div>
        <div>
          <p>Date aired:</p>
          <p>{aboutInfo[2] || ""}</p>
        </div>
        <div>
          <p>Duration:</p>
          <p>{aboutInfo[3] || ""}</p>
        </div>
      </div>
    </div>
  );
}
