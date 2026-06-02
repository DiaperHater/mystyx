import Loader from "./Loader";
import Icon from "./Icon";

const App = () => {
  return (
    <>
      <h2 className="text-2xl text-blue-400 mb-4">React is working</h2>
      <Icon name="point" />
      <Loader />
    </>
  );
};
export default App;
