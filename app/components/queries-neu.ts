import _base_ky, { HTTPError } from "ky";

import {
  AddFeedbackMutationResponse,
  GetExploreRecipesQueryResponse,
  GetRecipeFeedbacksResponse,
  GetRecipeQueryResponse,
  IncrementLikesMutationResponse,
  NewFeedback,
  PageResponseRecipeDto,
} from "@/app/_generated";
import {
  recipesPerPage,
  slowDown_AddFeedback,
  slowDown_GetExploreRecipes,
  slowDown_GetFeedbacks,
  slowDown_GetRecipe,
  slowDown_GetRecipeList,
  slowDown_IncreaseLikes,
  slowDown_SubscribeNewsletter,
} from "@/app/demo-config.tsx";

const runningOnServer = () => typeof window === "undefined";

const ky = _base_ky.create({
  retry: 0,
  prefixUrl: runningOnServer() ? "http://localhost:8080" : "/backend",
});

export async function fetchRecipes(
  page: number | string = 0,
  orderBy?: string | "time" | "likes",
): Promise<PageResponseRecipeDto> {
  const thePage = typeof page === "string" ? parseInt(page) : page;

  const theOrderBy =
    orderBy === "time" || orderBy === "likes" ? orderBy : "createdAt";

  const response = await ky
    .get("api/recipes", {
      searchParams: {
        page: thePage,
        size: recipesPerPage,
        sort: theOrderBy,
        slowdown: slowDown_GetRecipeList,
      },
    })
    .json();

  const recipes = PageResponseRecipeDto.parse(response);
  return recipes;
}

export async function fetchRecipe(recipeId: string) {
  const response = await ky
    .get("api/recipes/" + recipeId, {
      searchParams: {
        slowdown: slowDown_GetRecipe,
      },
      next: { tags: [`recipes/${recipeId}`] },
    })
    .json()
    .catch((ex) => {
      if (ex instanceof HTTPError && ex.response.status === 404) {
        return null;
      }
      throw ex;
    });

  if (!response) {
    return null;
  }

  return GetRecipeQueryResponse.parse(response);
}

export async function fetchFeedback(recipeId: string) {
  const response = await ky
    .get(`api/recipes/${recipeId}/feedbacks`, {
      searchParams: {
        slowdown: slowDown_GetFeedbacks,
      },
    })
    .json();

  return GetRecipeFeedbacksResponse.parse(response);
}

export async function fetchExploreRecipes(recipeId: string) {
  const response = await ky
    .get(`api/recipes/${recipeId}/explore`, {
      searchParams: {
        slowdown: slowDown_GetExploreRecipes,
      },
    })
    .json();

  return GetExploreRecipesQueryResponse.parse(response);
}

export async function saveFeedback(recipeId: string, newFeedback: NewFeedback) {
  const response = await ky
    .post(`api/recipes/${recipeId}/feedbacks`, {
      json: { feedbackData: newFeedback },
      searchParams: {
        slowdown: slowDown_AddFeedback,
      },
    })
    .json();

  return AddFeedbackMutationResponse.parse(response);
}

export async function saveLike(recipeId: string) {
  console.log("moin", recipeId);
  const response = await ky
    .patch(`api/recipes/${recipeId}/likes`, {
      searchParams: {
        slowdown: slowDown_IncreaseLikes,
      },
    })
    .json();

  console.log("RESPONSE", response);

  return IncrementLikesMutationResponse.parse(response);
}

export async function postSubscribeToNewsletter(email: string) {
  await ky.post("api/newsletter/subscribe", {
    searchParams: { slowdown: slowDown_SubscribeNewsletter },
    json: { email },
  });

  // assume this always works
}
