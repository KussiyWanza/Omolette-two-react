function Nutrition() {
  return (
    <div>
      <h2 className="text-2xl text-amber-800 font-bold my-4">Nutrition</h2>
      <p className="my-2">
        The table below shows nutritional values per serving without the
        additional fillings.
      </p>
      <table className="m-5 w-[90%]">
        <tr className="border-b-1 border-gray-300">
          <td className="p-3">Calories</td>
          <td className="text-amber-800 font-bold">277kcal</td>
        </tr>
        <tr className="border-b-1 border-gray-300">
          <td className="p-3">Carbs</td>
          <td className="text-amber-800 font-bold">0g</td>
        </tr>
        <tr className="border-b-1 border-gray-300">
          <td className="p-3">Protein</td>
          <td className="text-amber-800 font-bold">20g</td>
        </tr>
        <tr className="border-b-1 border-gray-300">
          <td className="p-3">Fat</td>
          <td className="text-amber-800 font-bold">22g</td>
        </tr>
      </table>
    </div>
  );
}

export default Nutrition;
