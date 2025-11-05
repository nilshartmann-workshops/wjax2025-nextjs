import { ReactNode } from "react";

import { DetailedRecipeDto } from "@/app/_generated";
import TwoColumnLayout from "@/app/components/layout/TwoColumnLayout.tsx";
import { CookingTime } from "@/app/components/recipepage/CookingTime.tsx";
import { Instructions } from "@/app/components/recipepage/Instructions.tsx";
import { RecipeBanner } from "@/app/components/recipepage/RecipeBanner.tsx";
import { Sidebar } from "@/app/components/Sidebar.tsx";
import IngredientsSection from "@/app/components/recipepage/IngredientsSection.tsx";

type RecipePageLayoutProps = {
  recipe: DetailedRecipeDto;
  sidebarTitle?: string;
  sidebar?: ReactNode;
};

export default function RecipeDetails({
  recipe,
  sidebarTitle = "Explore Recipes",
  sidebar,
}: RecipePageLayoutProps) {
  return (
    <>
      <RecipeBanner recipe={recipe} />
      <TwoColumnLayout sidebar={!!sidebar && <Sidebar>{sidebar}</Sidebar>}>
        <CookingTime
          cookTime={recipe.cookTime}
          preparationTime={recipe.preparationTime}
        />
        <IngredientsSection ingredients={recipe.ingredients} />
        <Instructions recipe={recipe} />
      </TwoColumnLayout>
    </>
  );
}
