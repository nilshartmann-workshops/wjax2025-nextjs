import { ReactNode } from "react";

import { DetailedRecipeDto } from "@/app/components/api-types.ts";
import TwoColumnLayout from "@/app/components/layout/TwoColumnLayout.tsx";
import { RecipeBanner } from "@/app/components/recipepage/RecipeBanner.tsx";
import RecipeCookingDescription from "@/app/components/recipepage/RecipeCookingDescription.tsx";
import { Sidebar } from "@/app/components/Sidebar.tsx";

type RecipePageLayoutProps = {
  recipe: DetailedRecipeDto;
  sidebarTitle?: string;
  sidebar?: ReactNode;
};

export default function RecipePageLayout({
  recipe,
  sidebarTitle = "Explore Recipes",
  sidebar,
}: RecipePageLayoutProps) {
  return (
    <>
      <RecipeBanner recipe={recipe} />
      <TwoColumnLayout sidebar={!!sidebar && <Sidebar>{sidebar}</Sidebar>}>
        <RecipeCookingDescription recipe={recipe} />
      </TwoColumnLayout>
    </>
  );
}
