import { Suspense } from "react";

import {
  DetailedRecipeDto,
  GetRecipeFeedbacksResponse,
} from "@/app/_generated";
import { H2 } from "@/app/components/Heading.tsx";
import FeedbackList from "@/app/components/recipepage/FeedbackList.tsx";
import IngredientsSection from "@/app/components/recipepage/IngredientsSection.tsx";
import { Sidebar } from "@/app/components/Sidebar.tsx";

import LoadingIndicator from "../LoadingIndicator.tsx";
import { CookingTime } from "./CookingTime.tsx";
import { AddFeedbackForm } from "./FeedbackForm.tsx";
import { Instructions } from "./Instructions.tsx";
import { RecipeBanner } from "./RecipeBanner.tsx";

type RecipePageContentProps = {
  recipe: DetailedRecipeDto;
  feedbackPromise: Promise<GetRecipeFeedbacksResponse>;
};

export default function RecipePageContent({
  recipe,
  feedbackPromise,
}: RecipePageContentProps) {
  return (
    <div>
      <RecipeBanner recipe={recipe} />
      <div className={"container mx-auto mt-8 mb-8 md:flex md:space-x-12"}>
        <div className={"md:w-2/3"}>
          <CookingTime
            cookTime={recipe.cookTime}
            preparationTime={recipe.preparationTime}
          />
          <IngredientsSection ingredients={recipe.ingredients} />
          <Instructions recipe={recipe} />
        </div>
        <div className={"md:w-1/3"}>
          <Sidebar>
            <H2>Feedback</H2>
            <Suspense
              fallback={
                <LoadingIndicator>Loading feedback...</LoadingIndicator>
              }
            >
              <FeedbackList feedbackPromise={feedbackPromise} />
            </Suspense>
            <AddFeedbackForm recipeId={recipe.id} />
          </Sidebar>
        </div>
      </div>
    </div>
  );
}
