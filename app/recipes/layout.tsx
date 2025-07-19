import { ReactNode } from "react";
import RecipesHeader from "@/app/components/layout/RecipesHeader.tsx";
import { Timer } from "@/app/components/Timer.tsx";
import BreakingNews from "@/app/components/BreakingNews.tsx";
import SkillChooser from "@/app/components/SkillChooser.tsx";
import { showSkillChooser } from "@/app/demo-config.tsx";

type RecipesLayoutProps = {
  children: ReactNode;
};

export default function RecipesLayout({ children }: RecipesLayoutProps) {
  return (
    <>
      <RecipesHeader>
        {showSkillChooser && <SkillChooser />}
        {/*<div*/}
        {/*  className={*/}
        {/*    "bg-goldgray/70 hover:bg-goldgray/80 max-w-80 rounded-lg p-4"*/}
        {/*  }*/}
        {/*>*/}
        {/*  <BreakingNews>*/}
        {/*    Chef’s tip of the day: Master the art of seasoning. +++ Explore our*/}
        {/*    latest collection of vegetarian recipes +++ Now trending:*/}
        {/*    Plant-based meals everyone will love +++ Newest dishes to impress at*/}
        {/*    your next dinner party*/}
        {/*  </BreakingNews>*/}
        {/*</div>*/}
        <Timer />
      </RecipesHeader>
      <main className={"flex grow flex-col"}>{children}</main>
    </>
  );
}
