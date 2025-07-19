import z from "zod";

export type ApprovalStatus = z.infer<typeof ApprovalStatus>;
export const ApprovalStatus = z.union([
  z.literal("APPROVAL_PENDING"),
  z.literal("APPROVED"),
  z.literal("REJECTED"),
]);

export type AdminFeedbackDto = z.infer<typeof AdminFeedbackDto>;
export const AdminFeedbackDto = z.object({
  approvalStatus: ApprovalStatus,
  comment: z.string(),
  commenter: z.string(),
  createdAt: z.string(),
  id: z.string(),
  rating: z.number(),
  recipeId: z.string(),
  recipeTitle: z.string(),
  updatedAt: z.string(),
});

export type ImageDto = z.infer<typeof ImageDto>;
export const ImageDto = z.object({
  id: z.string(),
  src: z.string(),
  title: z.string(),
});

export type IngredientDto = z.infer<typeof IngredientDto>;
export const IngredientDto = z.object({
  amount: z.number(),
  name: z.string(),
  unit: z.string(),
});

export type InstructionDto = z.infer<typeof InstructionDto>;
export const InstructionDto = z.object({
  description: z.string(),
});

export type AdminRecipeDto = z.infer<typeof AdminRecipeDto>;
export const AdminRecipeDto = z.object({
  categoryIds: z.array(z.string()),
  cookTime: z.union([z.number(), z.undefined()]).optional(),
  createdAt: z.string(),
  feedbackCount: z.number(),
  headline: z.string(),
  id: z.string(),
  image: ImageDto,
  ingredients: z.array(IngredientDto),
  instructions: z.array(InstructionDto),
  likes: z.number(),
  mealTypeId: z.string(),
  preparationTime: z.union([z.number(), z.undefined()]).optional(),
  title: z.string(),
  updatedAt: z.string(),
});

export type CategoryDto = z.infer<typeof CategoryDto>;
export const CategoryDto = z.object({
  description: z.string(),
  icon: z.string(),
  id: z.string(),
  title: z.string(),
  type: z.string(),
});

export type Ingredient = z.infer<typeof Ingredient>;
export const Ingredient = z.object({
  amount: z.number(),
  name: z.string(),
  orderNo: z.number(),
  unit: z.string(),
});

export type Instruction = z.infer<typeof Instruction>;
export const Instruction = z.object({
  description: z.string().optional(),
  orderNo: z.number().optional(),
});

export type DetailedRecipeDto = z.infer<typeof DetailedRecipeDto>;
export const DetailedRecipeDto = z.object({
  categories: z.array(CategoryDto),
  cookTime: z.number(),
  createdAt: z.string(),
  headline: z.string(),
  id: z.string(),
  image: ImageDto,
  ingredients: z.array(Ingredient),
  instructions: z.array(Instruction),
  likes: z.number(),
  mealType: z.string(),
  preparationTime: z.number(),
  title: z.string(),
  userFullname: z.string(),
});

export type ExploreRecipeDto = z.infer<typeof ExploreRecipeDto>;
export const ExploreRecipeDto = z.object({
  id: z.string(),
  image: ImageDto,
  mealType: z.string(),
  title: z.string(),
});

export type Feedback = z.infer<typeof Feedback>;
export const Feedback = z.object({
  approvalStatus: z.union([ApprovalStatus, z.undefined()]).optional(),
  comment: z.string(),
  commenter: z.string(),
  createdAt: z.string(),
  id: z.union([z.number(), z.undefined()]).optional(),
  rating: z.number(),
  updatedAt: z.string(),
});

export type FeedbackDto = z.infer<typeof FeedbackDto>;
export const FeedbackDto = z.object({
  comment: z.string(),
  commenter: z.string(),
  createdAt: z.string(),
  id: z.string(),
  rating: z.number(),
});

export type GetRecipeFeedbacksResponse = z.infer<
  typeof GetRecipeFeedbacksResponse
>;
export const GetRecipeFeedbacksResponse = z.object({
  feedbacks: z.array(Feedback),
});

export type GetRecipeIngredientsResponse = z.infer<
  typeof GetRecipeIngredientsResponse
>;
export const GetRecipeIngredientsResponse = z.object({
  id: z.string(),
  ingredients: z.array(Ingredient),
});

export type GetRecipeResponse = z.infer<typeof GetRecipeResponse>;
export const GetRecipeResponse = z.object({
  recipe: DetailedRecipeDto,
});

export type RecipeDto = z.infer<typeof RecipeDto>;
export const RecipeDto = z.object({
  categories: z.array(CategoryDto),
  cookTime: z.number(),
  createdAt: z.string(),
  headline: z.string(),
  id: z.string(),
  image: ImageDto,
  likes: z.number(),
  mealType: z.string(),
  preparationTime: z.number(),
  title: z.string(),
  userFullname: z.string(),
});

export type GetSearchDetailResponse = z.infer<typeof GetSearchDetailResponse>;
export const GetSearchDetailResponse = z.object({
  recipe: RecipeDto,
});

export type IncrementLikesResponse = z.infer<typeof IncrementLikesResponse>;
export const IncrementLikesResponse = z.object({
  newLikes: z.number(),
  recipeId: z.string(),
});

export type IngredientRequest = z.infer<typeof IngredientRequest>;
export const IngredientRequest = z.object({
  amount: z.number(),
  name: z.string(),
  unit: z.string(),
});

export type InstructionRequest = z.infer<typeof InstructionRequest>;
export const InstructionRequest = z.object({
  description: z.string(),
});

export type LoginRequest = z.infer<typeof LoginRequest>;
export const LoginRequest = z.object({
  password: z.string(),
  username: z.string(),
});

export type LoginResponse = z.infer<typeof LoginResponse>;
export const LoginResponse = z.object({
  message: z.string().optional(),
});

export type MeDto = z.infer<typeof MeDto>;
export const MeDto = z.object({
  fullname: z.string(),
});

export type MealTypeDto = z.infer<typeof MealTypeDto>;
export const MealTypeDto = z.object({
  id: z.string().optional(),
  name: z.string().optional(),
});

export type NewApprovalStatus = z.infer<typeof NewApprovalStatus>;
export const NewApprovalStatus = z.union([
  z.literal("APPROVED"),
  z.literal("REJECTED"),
]);

export type NewFeedback = z.infer<typeof NewFeedback>;
export const NewFeedback = z.object({
  comment: z.string(),
  commenter: z.string(),
  stars: z.number(),
});

export type PageResponseAdminFeedbackDto = z.infer<
  typeof PageResponseAdminFeedbackDto
>;
export const PageResponseAdminFeedbackDto = z.object({
  content: z.array(AdminFeedbackDto),
  hasNext: z.boolean(),
  hasPrevious: z.boolean(),
  meta: z.union([z.string(), z.undefined()]).optional(),
  pageNumber: z.number(),
  totalPages: z.number(),
});

export type PageResponseAdminRecipeDto = z.infer<
  typeof PageResponseAdminRecipeDto
>;
export const PageResponseAdminRecipeDto = z.object({
  content: z.array(AdminRecipeDto),
  hasNext: z.boolean(),
  hasPrevious: z.boolean(),
  meta: z.union([z.string(), z.undefined()]).optional(),
  pageNumber: z.number(),
  totalPages: z.number(),
});

export type PageResponseFeedbackDto = z.infer<typeof PageResponseFeedbackDto>;
export const PageResponseFeedbackDto = z.object({
  content: z.array(FeedbackDto),
  hasNext: z.boolean(),
  hasPrevious: z.boolean(),
  meta: z.union([z.string(), z.undefined()]).optional(),
  pageNumber: z.number(),
  totalPages: z.number(),
});

export type PageResponseRecipeDto = z.infer<typeof PageResponseRecipeDto>;
export const PageResponseRecipeDto = z.object({
  content: z.array(RecipeDto),
  hasNext: z.boolean(),
  hasPrevious: z.boolean(),
  meta: z.union([z.string(), z.undefined()]).optional(),
  pageNumber: z.number(),
  totalPages: z.number(),
});

export type RecipeSummaryDto = z.infer<typeof RecipeSummaryDto>;
export const RecipeSummaryDto = z.object({
  id: z.string(),
  mealType: z.string(),
  title: z.string(),
});

export type PageResponseRecipeSummaryDto = z.infer<
  typeof PageResponseRecipeSummaryDto
>;
export const PageResponseRecipeSummaryDto = z.object({
  content: z.array(RecipeSummaryDto),
  hasNext: z.boolean(),
  hasPrevious: z.boolean(),
  meta: z.union([z.string(), z.undefined()]).optional(),
  pageNumber: z.number(),
  totalPages: z.number(),
});

export type PostFeedbackRequest = z.infer<typeof PostFeedbackRequest>;
export const PostFeedbackRequest = z.object({
  feedbackData: NewFeedback,
});

export type PostFeedbackResponse = z.infer<typeof PostFeedbackResponse>;
export const PostFeedbackResponse = z.object({
  newFeedback: Feedback,
});

export type PostNewsletterRegistrationRequest = z.infer<
  typeof PostNewsletterRegistrationRequest
>;
export const PostNewsletterRegistrationRequest = z.object({
  email: z.string(),
});

export type PostNewsletterRegistrationResponse = z.infer<
  typeof PostNewsletterRegistrationResponse
>;
export const PostNewsletterRegistrationResponse = z.object({
  email: z.string(),
});

export type RecipeRequest = z.infer<typeof RecipeRequest>;
export const RecipeRequest = z.object({
  categoryIds: z.array(z.string()),
  cookTime: z.union([z.number(), z.undefined()]).optional(),
  headline: z.string(),
  imageId: z.string(),
  ingredients: z.array(IngredientRequest),
  instructions: z.array(InstructionRequest),
  mealTypeId: z.string(),
  preparationTime: z.union([z.number(), z.undefined()]).optional(),
  title: z.string(),
});

export type SetFeedbackApprovalStatusRequest = z.infer<
  typeof SetFeedbackApprovalStatusRequest
>;
export const SetFeedbackApprovalStatusRequest = z.object({
  newApprovalStatus: NewApprovalStatus,
});

export type SetFeedbackApprovalStatusResponse = z.infer<
  typeof SetFeedbackApprovalStatusResponse
>;
export const SetFeedbackApprovalStatusResponse = z.object({
  approvalStatus: ApprovalStatus,
});

export type get_GetCategories = typeof get_GetCategories;
export const get_GetCategories = {
  method: z.literal("GET"),
  path: z.literal("/api/admin/categories"),
  parameters: z.object({
    query: z.object({
      slowdown: z.number().optional(),
    }),
  }),
  response: z.unknown(),
};

export type get_GetFeedbackDashboardList = typeof get_GetFeedbackDashboardList;
export const get_GetFeedbackDashboardList = {
  method: z.literal("GET"),
  path: z.literal("/api/admin/feedback-dashboard-list"),
  parameters: z.object({
    query: z.object({
      page: z.number().optional(),
      size: z.number().optional(),
      slowdown: z.number().optional(),
    }),
  }),
  response: z.unknown(),
};

export type delete_DeleteFeedback = typeof delete_DeleteFeedback;
export const delete_DeleteFeedback = {
  method: z.literal("DELETE"),
  path: z.literal("/api/admin/feedback/{feedbackId}"),
  parameters: z.object({
    query: z.object({
      slowdown: z.number().optional(),
    }),
    path: z.object({
      feedbackId: z.number(),
    }),
  }),
  response: z.unknown(),
};

export type patch_SetFeedbackApprovalStatus =
  typeof patch_SetFeedbackApprovalStatus;
export const patch_SetFeedbackApprovalStatus = {
  method: z.literal("PATCH"),
  path: z.literal("/api/admin/feedback/{feedbackId}/approval-status"),
  parameters: z.object({
    query: z.object({
      slowdown: z.number().optional(),
    }),
    path: z.object({
      feedbackId: z.number(),
    }),
    body: SetFeedbackApprovalStatusRequest,
  }),
  response: z.unknown(),
};

export type get_GetAllImages = typeof get_GetAllImages;
export const get_GetAllImages = {
  method: z.literal("GET"),
  path: z.literal("/api/admin/images"),
  parameters: z.object({
    query: z.object({
      slowdown: z.number().optional(),
    }),
  }),
  response: z.unknown(),
};

export type post_UploadImage = typeof post_UploadImage;
export const post_UploadImage = {
  method: z.literal("POST"),
  path: z.literal("/api/admin/images"),
  parameters: z.object({
    body: z.object({
      file: z.string(),
      title: z.string(),
    }),
  }),
  response: z.unknown(),
};

export type get_GetImageById = typeof get_GetImageById;
export const get_GetImageById = {
  method: z.literal("GET"),
  path: z.literal("/api/admin/images/{imageId}"),
  parameters: z.object({
    query: z.object({
      slowdown: z.number().optional(),
    }),
    path: z.object({
      imageId: z.string(),
    }),
  }),
  response: z.unknown(),
};

export type get_GetMe = typeof get_GetMe;
export const get_GetMe = {
  method: z.literal("GET"),
  path: z.literal("/api/admin/me"),
  parameters: z.object({
    query: z.object({
      slowdown: z.number().optional(),
    }),
  }),
  response: z.unknown(),
};

export type get_GetMealTypes = typeof get_GetMealTypes;
export const get_GetMealTypes = {
  method: z.literal("GET"),
  path: z.literal("/api/admin/meal-types"),
  parameters: z.object({
    query: z.object({
      slowdown: z.number().optional(),
    }),
  }),
  response: z.unknown(),
};

export type get_GetRecipeDashboardList = typeof get_GetRecipeDashboardList;
export const get_GetRecipeDashboardList = {
  method: z.literal("GET"),
  path: z.literal("/api/admin/recipe-dashboard-list"),
  parameters: z.object({
    query: z.object({
      page: z.number().optional(),
      size: z.number().optional(),
      slowdown: z.number().optional(),
    }),
  }),
  response: z.unknown(),
};

export type post_CreateRecipe = typeof post_CreateRecipe;
export const post_CreateRecipe = {
  method: z.literal("POST"),
  path: z.literal("/api/admin/recipes"),
  parameters: z.object({
    query: z.object({
      slowdown: z.number().optional(),
    }),
    body: RecipeRequest,
  }),
  response: z.unknown(),
};

export type get_GetAdminRecipe = typeof get_GetAdminRecipe;
export const get_GetAdminRecipe = {
  method: z.literal("GET"),
  path: z.literal("/api/admin/recipes/{recipeId}"),
  parameters: z.object({
    query: z.object({
      slowdown: z.number().optional(),
    }),
    path: z.object({
      recipeId: z.number(),
    }),
  }),
  response: z.unknown(),
};

export type put_UpdateRecipe = typeof put_UpdateRecipe;
export const put_UpdateRecipe = {
  method: z.literal("PUT"),
  path: z.literal("/api/admin/recipes/{recipeId}"),
  parameters: z.object({
    query: z.object({
      slowdown: z.number().optional(),
    }),
    path: z.object({
      recipeId: z.string(),
    }),
    body: RecipeRequest,
  }),
  response: z.unknown(),
};

export type post_Login = typeof post_Login;
export const post_Login = {
  method: z.literal("POST"),
  path: z.literal("/api/login"),
  parameters: z.object({
    body: LoginRequest,
  }),
  response: z.unknown(),
};

export type post_Logout = typeof post_Logout;
export const post_Logout = {
  method: z.literal("POST"),
  path: z.literal("/api/logout"),
  parameters: z.never(),
  response: z.unknown(),
};

export type post_SubscribeToNewsletter = typeof post_SubscribeToNewsletter;
export const post_SubscribeToNewsletter = {
  method: z.literal("POST"),
  path: z.literal("/api/newsletter/subscribe"),
  parameters: z.object({
    query: z.object({
      slowdown: z.number().optional(),
    }),
    body: PostNewsletterRegistrationRequest,
  }),
  response: PostNewsletterRegistrationResponse,
};

export type get_Recipes = typeof get_Recipes;
export const get_Recipes = {
  method: z.literal("GET"),
  path: z.literal("/api/recipes"),
  parameters: z.object({
    query: z.object({
      page: z.number().optional(),
      size: z.number().optional(),
      sort: z
        .union([z.literal("time"), z.literal("likes"), z.literal("rating")])
        .optional(),
      ids: z.string().optional(),
      slowdown: z.number().optional(),
    }),
  }),
  response: PageResponseRecipeDto,
};

export type get_GetRecipe = typeof get_GetRecipe;
export const get_GetRecipe = {
  method: z.literal("GET"),
  path: z.literal("/api/recipes/{recipeId}"),
  parameters: z.object({
    query: z.object({
      slowdown: z.number().optional(),
    }),
    path: z.object({
      recipeId: z.string(),
    }),
  }),
  response: GetRecipeResponse,
};

export type get_GetExploreRecipes = typeof get_GetExploreRecipes;
export const get_GetExploreRecipes = {
  method: z.literal("GET"),
  path: z.literal("/api/recipes/{recipeId}/explore"),
  parameters: z.object({
    query: z.object({
      slowdown: z.number().optional(),
    }),
    path: z.object({
      recipeId: z.string(),
    }),
  }),
  response: z.array(ExploreRecipeDto),
};

export type get_GetFeedback = typeof get_GetFeedback;
export const get_GetFeedback = {
  method: z.literal("GET"),
  path: z.literal("/api/recipes/{recipeId}/feedback"),
  parameters: z.object({
    query: z.object({
      page: z.number(),
      slowdown: z.number(),
    }),
    path: z.object({
      recipeId: z.string(),
    }),
  }),
  response: PageResponseFeedbackDto,
};

export type get_GetFeedbacks = typeof get_GetFeedbacks;
export const get_GetFeedbacks = {
  method: z.literal("GET"),
  path: z.literal("/api/recipes/{recipeId}/feedbacks"),
  parameters: z.object({
    query: z.object({
      slowdown: z.number().optional(),
    }),
    path: z.object({
      recipeId: z.string(),
    }),
  }),
  response: GetRecipeFeedbacksResponse,
};

export type post_AddFeedback = typeof post_AddFeedback;
export const post_AddFeedback = {
  method: z.literal("POST"),
  path: z.literal("/api/recipes/{recipeId}/feedbacks"),
  parameters: z.object({
    query: z.object({
      slowdown: z.number().optional(),
    }),
    path: z.object({
      recipeId: z.string(),
    }),
    body: PostFeedbackRequest,
  }),
  response: PostFeedbackResponse,
};

export type get_GetIngredients = typeof get_GetIngredients;
export const get_GetIngredients = {
  method: z.literal("GET"),
  path: z.literal("/api/recipes/{recipeId}/ingredients"),
  parameters: z.object({
    query: z.object({
      slowdown: z.number().optional(),
    }),
    path: z.object({
      recipeId: z.string(),
    }),
  }),
  response: GetRecipeIngredientsResponse,
};

export type patch_IncrementLikes = typeof patch_IncrementLikes;
export const patch_IncrementLikes = {
  method: z.literal("PATCH"),
  path: z.literal("/api/recipes/{recipeId}/likes"),
  parameters: z.object({
    query: z.object({
      slowdown: z.number().optional(),
    }),
    path: z.object({
      recipeId: z.string(),
    }),
  }),
  response: IncrementLikesResponse,
};

export type get_Search = typeof get_Search;
export const get_Search = {
  method: z.literal("GET"),
  path: z.literal("/api/search"),
  parameters: z.object({
    query: z.object({
      search: z.string(),
      page: z.number(),
      slowdown: z.number(),
    }),
  }),
  response: PageResponseRecipeSummaryDto,
};

export type get_GetSearchDetails = typeof get_GetSearchDetails;
export const get_GetSearchDetails = {
  method: z.literal("GET"),
  path: z.literal("/api/search/{recipeId}/details"),
  parameters: z.object({
    query: z.object({
      slowdown: z.number().optional(),
    }),
    path: z.object({
      recipeId: z.string(),
    }),
  }),
  response: GetSearchDetailResponse,
};

// <EndpointByMethod>
export const EndpointByMethod = {
  get: {
    "/api/admin/categories": get_GetCategories,
    "/api/admin/feedback-dashboard-list": get_GetFeedbackDashboardList,
    "/api/admin/images": get_GetAllImages,
    "/api/admin/images/{imageId}": get_GetImageById,
    "/api/admin/me": get_GetMe,
    "/api/admin/meal-types": get_GetMealTypes,
    "/api/admin/recipe-dashboard-list": get_GetRecipeDashboardList,
    "/api/admin/recipes/{recipeId}": get_GetAdminRecipe,
    "/api/recipes": get_Recipes,
    "/api/recipes/{recipeId}": get_GetRecipe,
    "/api/recipes/{recipeId}/explore": get_GetExploreRecipes,
    "/api/recipes/{recipeId}/feedback": get_GetFeedback,
    "/api/recipes/{recipeId}/feedbacks": get_GetFeedbacks,
    "/api/recipes/{recipeId}/ingredients": get_GetIngredients,
    "/api/search": get_Search,
    "/api/search/{recipeId}/details": get_GetSearchDetails,
  },
  delete: {
    "/api/admin/feedback/{feedbackId}": delete_DeleteFeedback,
  },
  patch: {
    "/api/admin/feedback/{feedbackId}/approval-status":
      patch_SetFeedbackApprovalStatus,
    "/api/recipes/{recipeId}/likes": patch_IncrementLikes,
  },
  post: {
    "/api/admin/images": post_UploadImage,
    "/api/admin/recipes": post_CreateRecipe,
    "/api/login": post_Login,
    "/api/logout": post_Logout,
    "/api/newsletter/subscribe": post_SubscribeToNewsletter,
    "/api/recipes/{recipeId}/feedbacks": post_AddFeedback,
  },
  put: {
    "/api/admin/recipes/{recipeId}": put_UpdateRecipe,
  },
};
export type EndpointByMethod = typeof EndpointByMethod;
// </EndpointByMethod>

// <EndpointByMethod.Shorthands>
export type GetEndpoints = EndpointByMethod["get"];
export type DeleteEndpoints = EndpointByMethod["delete"];
export type PatchEndpoints = EndpointByMethod["patch"];
export type PostEndpoints = EndpointByMethod["post"];
export type PutEndpoints = EndpointByMethod["put"];
export type AllEndpoints = EndpointByMethod[keyof EndpointByMethod];
// </EndpointByMethod.Shorthands>

// <ApiClientTypes>
export type EndpointParameters = {
  body?: unknown;
  query?: Record<string, unknown>;
  header?: Record<string, unknown>;
  path?: Record<string, unknown>;
};

export type MutationMethod = "post" | "put" | "patch" | "delete";
export type Method = "get" | "head" | MutationMethod;

export type DefaultEndpoint = {
  parameters?: EndpointParameters | undefined;
  response: unknown;
};

export type Endpoint<TConfig extends DefaultEndpoint = DefaultEndpoint> = {
  operationId: string;
  method: Method;
  path: string;
  parameters?: TConfig["parameters"];
  meta: {
    alias: string;
    hasParameters: boolean;
    areParametersRequired: boolean;
  };
  response: TConfig["response"];
};

type Fetcher = (
  method: Method,
  url: string,
  parameters?: EndpointParameters | undefined,
) => Promise<Endpoint["response"]>;

type RequiredKeys<T> = {
  [P in keyof T]-?: undefined extends T[P] ? never : P;
}[keyof T];

type MaybeOptionalArg<T> =
  RequiredKeys<T> extends never ? [config?: T] : [config: T];

// </ApiClientTypes>

// <ApiClient>
export class ApiClient {
  baseUrl: string = "";

  constructor(public fetcher: Fetcher) {}

  setBaseUrl(baseUrl: string) {
    this.baseUrl = baseUrl;
    return this;
  }

  // <ApiClient.get>
  get<Path extends keyof GetEndpoints, TEndpoint extends GetEndpoints[Path]>(
    path: Path,
    ...params: MaybeOptionalArg<z.infer<TEndpoint["parameters"]>>
  ): Promise<z.infer<TEndpoint["response"]>> {
    return this.fetcher("get", this.baseUrl + path, params[0]) as Promise<
      z.infer<TEndpoint["response"]>
    >;
  }
  // </ApiClient.get>

  // <ApiClient.delete>
  delete<
    Path extends keyof DeleteEndpoints,
    TEndpoint extends DeleteEndpoints[Path],
  >(
    path: Path,
    ...params: MaybeOptionalArg<z.infer<TEndpoint["parameters"]>>
  ): Promise<z.infer<TEndpoint["response"]>> {
    return this.fetcher("delete", this.baseUrl + path, params[0]) as Promise<
      z.infer<TEndpoint["response"]>
    >;
  }
  // </ApiClient.delete>

  // <ApiClient.patch>
  patch<
    Path extends keyof PatchEndpoints,
    TEndpoint extends PatchEndpoints[Path],
  >(
    path: Path,
    ...params: MaybeOptionalArg<z.infer<TEndpoint["parameters"]>>
  ): Promise<z.infer<TEndpoint["response"]>> {
    return this.fetcher("patch", this.baseUrl + path, params[0]) as Promise<
      z.infer<TEndpoint["response"]>
    >;
  }
  // </ApiClient.patch>

  // <ApiClient.post>
  post<Path extends keyof PostEndpoints, TEndpoint extends PostEndpoints[Path]>(
    path: Path,
    ...params: MaybeOptionalArg<z.infer<TEndpoint["parameters"]>>
  ): Promise<z.infer<TEndpoint["response"]>> {
    return this.fetcher("post", this.baseUrl + path, params[0]) as Promise<
      z.infer<TEndpoint["response"]>
    >;
  }
  // </ApiClient.post>

  // <ApiClient.put>
  put<Path extends keyof PutEndpoints, TEndpoint extends PutEndpoints[Path]>(
    path: Path,
    ...params: MaybeOptionalArg<z.infer<TEndpoint["parameters"]>>
  ): Promise<z.infer<TEndpoint["response"]>> {
    return this.fetcher("put", this.baseUrl + path, params[0]) as Promise<
      z.infer<TEndpoint["response"]>
    >;
  }
  // </ApiClient.put>
}

export function createApiClient(fetcher: Fetcher, baseUrl?: string) {
  return new ApiClient(fetcher).setBaseUrl(baseUrl ?? "");
}

/**
 Example usage:
 const api = createApiClient((method, url, params) =>
   fetch(url, { method, body: JSON.stringify(params) }).then((res) => res.json()),
 );
 api.get("/users").then((users) => console.log(users));
 api.post("/users", { body: { name: "John" } }).then((user) => console.log(user));
 api.put("/users/:id", { path: { id: 1 }, body: { name: "John" } }).then((user) => console.log(user));
*/

// </ApiClient
