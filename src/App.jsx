import RecipeHeader from "./components/RecipeHeader";
import PreparationTime from "./components/PreparationTime";
import Ingredients from "./components/Ingredients";
import Instructions from "./components/Instructions";
import Nutrition from "./components/Nutrition";

function App() {
  return (
    <section className="bg-[#f3e5d8] grid place-items-center h-screen-100">
      <div className="bg-white rounded-3xl p-4 w[45rem] w-[70%] my-30">
        <RecipeHeader />
        <PreparationTime />
        <Ingredients />
        <Instructions />
        <Nutrition />
      </div>
    </section>
  );
}

export default App;
