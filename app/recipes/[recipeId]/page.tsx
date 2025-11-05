import { notFound } from "next/navigation";

import {
  fetchExploreRecipes,
  fetchRecipe,
} from "@/app/components/queries-neu.ts";
import RecipeDetails from "@/app/components/recipepage/RecipeDetails.tsx";
import { SidebarBox } from "@/app/components/SidebarBox.tsx";
import ExploreRecipeSlider from "@/app/components/recipepage/ExploreRecipeSlider.tsx";
import { Suspense } from "react";
import LoadingIndicator from "@/app/components/LoadingIndicator.tsx";

// -----------------------
//  rpage
// -----------------------

type RecipePageProps = {
  params: Promise<Record<string, string>>;
};

export default async function RecipePage({ params }: RecipePageProps) {
  const { recipeId } = await params;

  const exploreRecipesPromise = fetchExploreRecipes(recipeId);

  const recipe = await fetchRecipe(recipeId);
  if (!recipe) {
    return notFound();
  }

  return (
    <RecipeDetails
      recipe={recipe.recipe}
      sidebar={
        <SidebarBox title={"Explore"}>
          <Suspense fallback={<LoadingIndicator />}>
            <ExploreRecipeSlider
              exploreRecipesPromise={exploreRecipesPromise}
            />
          </Suspense>
        </SidebarBox>
      }
    />
  );
}
