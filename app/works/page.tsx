import { pageWidth, title } from "@/components/styles";
import { Works } from "@/components/work";
import { Back } from "@/components/controls";
import { nav } from "@/lib/portfolio";
export const metadata = { title: nav.works };
export default function Index() {
  return (
    <div
      className={pageWidth + " relative max-w-[1120px] pt-[42px] phone:pt-16"}
    >
      <Back />
      <h1 className={title}>
        {nav.works}
        <span className="text-accent">.</span>
      </h1>
      <Works />
    </div>
  );
}
