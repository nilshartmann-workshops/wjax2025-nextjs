import { fetchRecipes } from "@/app/components/queries-neu.ts";
import RecipeList from "@/app/components/recipelistpage/RecipeList.tsx";

export default async function RecipeListPage() {
  // DAS HIER IST SOWAS WIE EIN CONTROLLER
  //  -> Wird für eine Route aufgerufen
  //  -> lädt daten ("Model")
  //  -> hat logik (hier wenig)
  //  -> und liefert die UI zurück

  console.log(
    "Im Gegensatz zu SSR werden RSCs nur im Server ausgeführt",
    new Date().toISOString(),
  );

  const recipes = await fetchRecipes();
  return (
    <div className={"RecipeListPage"}>
      <RecipeList recipes={recipes} />
    </div>
  );
}
