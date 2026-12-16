import FryingPan from "./FryingPan";
import Recipe from "./Recipe";
import Spinner from "./Spinner";

const Home = ({ recipes, loading, error }) => {
  return (
    <main className="container mx-auto px-6 pb-16">
      <header className="text-center pt-4 pb-10 max-w-3xl mx-auto">
        <p className="uppercase tracking-[0.3em] text-xs font-bold text-orange-600">
          From the Forkify kitchen
        </p>
        <h1
          className="text-5xl lg:text-6xl font-bold text-stone-800 mt-3"
          style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
        >
          Tonight, cook something worth remembering.
        </h1>
        <p className="mt-4 text-stone-500">
          Search real recipes, open one for ingredients and servings, and keep
          the keepers in your favourites.
        </p>
      </header>
      {error && !loading ? (
        <p className="text-center text-rose-600 font-semibold" role="alert">
          {error} Try another search above.
        </p>
      ) : null}
      {!loading && !error && recipes.length === 0 ? (
        <div className="text-center">
          <p className="text-2xl lg:text-4xl font-semibold text-orange-400">
            Search for a recipe to begin…
          </p>
          <FryingPan />
        </div>
      ) : null}
      {loading && (
        <div className="flex justify-center py-10" aria-label="Loading recipes">
          <Spinner />
        </div>
      )}
      {recipes?.length > 0 && (
        <section className="flex flex-wrap gap-8 justify-center" aria-label="Recipe results">
          {recipes.slice(0, 8).map((recipe) => (
            <Recipe recipe={recipe} key={recipe.id} />
          ))}
        </section>
      )}
    </main>
  );
};

export default Home;
