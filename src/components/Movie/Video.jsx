import { useSelector } from "react-redux";
import { searchParamInYoutube } from "../../tools/searchParamInYoutube";
import SkeletonVideo from "../Skeletons/SkeletonVideo";

export function Video() {
  const { searchFilm, status } = useSelector((store) => store.movies);

  const trailerUrl = searchFilm?.film?.trailerUrl;

  if (status === "loading") {
    return (
      <div className="video-wrapper">
        <SkeletonVideo />
      </div>
    );
  }

  const videoUrl = trailerUrl ? searchParamInYoutube(trailerUrl) : "";
  return (
    <>
      <div className="video-wrapper">
        <iframe
          width="1200"
          height="915"
          src={`https://www.youtube.com/embed/${videoUrl}`}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
    </>
  );
}
