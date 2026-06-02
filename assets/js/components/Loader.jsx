import { GridLoader } from "react-spinners";

const Loader = () => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "80vh",
        paddingBottom: "40vh",
      }}
    >
      <GridLoader color="#006A53" />
    </div>
  );
};
export default Loader;