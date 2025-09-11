function RecipeHeader() {
  return (
    <div>
      <img
        className="w-[45rem] h-[25rem] object-center rounded-2xl flex justify-self-center"
        src="/public/omolette.jpg"
        alt="An egg omolette"
      ></img>
      <h1 className="text-3xl font-bold text-gray-600 my-4 font-mono">
        Simple Omolette Recipe
      </h1>
      <p>
        An easy and quick dish perfect for any meal. This classic Omolette
        combines beaten eggs cooked to perfection, optionally filled with your
        choice of cheese, vegetables, or meat.
      </p>
    </div>
  );
}

export default RecipeHeader;
