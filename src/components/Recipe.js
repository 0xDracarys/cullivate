import { Link } from "react-router-dom";

const Recipe = ({ recipe }) => {
  return (
    <article className="recipe w-80 overflow-hidden bg-white rounded-3xl shadow-xl shadow-orange-200/50 ring-1 ring-orange-100 flex flex-col hover:-translate-y-1 hover:shadow-2xl duration-300">
      <div className="img h-44 overflow-hidden">
        <img src={recipe.image_url} alt={recipe.title} className="block w-full h-full object-cover" loading="lazy" />
      </div>
      <div className="texts p-6 flex flex-col gap-2 grow">
        <span className="publisher text-xs uppercase text-orange-600 font-bold tracking-widest">
          {recipe.publisher}
        </span>
        <h2 className="title text-2xl font-semibold text-stone-800 leading-snug" style={{ fontFamily: "Georgia, serif" }}>
          {recipe.title}
        </h2>
        <Link
          to={`/recipe-item/${recipe.id}`}
          className="mt-auto pt-3 inline-flex items-center gap-2 text-orange-700 font-bold uppercase text-sm tracking-wider hover:text-orange-900 focus:outline-none focus:ring-2 focus:ring-orange-500 rounded"
        >
          View recipe <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
};

export default Recipe;
