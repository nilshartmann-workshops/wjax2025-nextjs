"use server";

import { postSubscribeToNewsletter } from "@/app/components/queries-neu.ts";

export async function subscribeToNewsletter(email: string) {
  await postSubscribeToNewsletter(email);

  // assume this always works
}
