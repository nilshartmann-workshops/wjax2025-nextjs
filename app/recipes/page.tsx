// React Server Component (RSC)
import { fetchRecipes } from "@/app/components/queries-neu.ts";
import RecipeList from "@/app/components/recipelistpage/RecipeList.tsx";

export default async function RecipesPage() {
  const recipes = await fetchRecipes();

  return (
    <div className={"RecipeListPage"}>
      <RecipeList recipes={recipes} />
    </div>
  );
}
