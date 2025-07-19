import RecipeList from "@/app/components/recipelistpage/RecipeList.tsx";
import { H1 } from "@/app/components/Heading.tsx";
import RecipeListNavBar from "@/app/components/recipelistpage/RecipeListNavBar.tsx";
import RecipeListPaginationBar from "@/app/components/recipelistpage/RecipeListPaginationBar.tsx";
import { fetchRecipes } from "@/app/components/queries-neu.ts";

type RecipeListPageProps = {
  searchParams: Promise<{
    page: string;
    orderBy: string;
  }>;
};

export default async function RecipeListPage({
  searchParams,
}: RecipeListPageProps) {
  console.log("Rendering RecipeListPage", new Date().toLocaleTimeString());

  const { page, orderBy } = await searchParams;

  const recipes = await fetchRecipes(page, orderBy);

  return (
    <div className={"container mx-auto pt-8"}>
      <RecipeListNavBar currentSearchParams={searchParams} />
      <RecipeList recipes={recipes} />
      <RecipeListPaginationBar pageable={recipes} />
    </div>
  );
}
