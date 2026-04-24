import ContentLoader from "react-content-loader";

const MyLoader = (props) => (
  <ContentLoader
    speed={2}
    width={1200}
    height={915}
    viewBox="0 0 1238 700"
    backgroundColor="#808080"
    foregroundColor="#d6d6d6"
    {...props}
  >
    <rect x="0" y="0" rx="10" ry="10" width="1238" height="700" />
  </ContentLoader>
);

export default MyLoader;
