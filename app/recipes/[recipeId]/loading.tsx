import GlobalLoadingIndicator from "@/app/components/GlobalLoadingIndicator.tsx";

// HINWEIS:
//  In Next.js 16 könnte die Seite gecacht weden
export default function Loading() {
  return <GlobalLoadingIndicator />;
}
