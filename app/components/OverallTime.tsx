import { formatMinuteDuration } from "@/app/components/FormatMinuteDuration.tsx";
import { useSkillContext } from "@/app/components/SkillContext.tsx";
type OverallTimeProps = {
  cookTime: number;
  preparationTime: number;
};
export default function OverallTime({
  cookTime,
  preparationTime,
}: OverallTimeProps) {
  const userPreparationTime = preparationTime;
  return (
    <p className="me-2 inline-block rounded border border-green bg-white p-2 text-[15px] text-green">
      <i className="fa-regular fa-clock mr-2"></i>
      {formatMinuteDuration(cookTime + userPreparationTime)}
    </p>
  );
}
