import Image from "next/image";
import { Check } from "lucide-react";
import { bankOverlay, receipt, type projects } from "@/lib/portfolio";

const backgrounds: Record<string, string> = {
  skimless: "bg-[linear-gradient(125deg,#b7abe9,#e6deff_54%,#bdaae9)]",
  "home-of-korean-beauty":
    "bg-[linear-gradient(122deg,#dfb391,#fae0be_52%,#d9a581)]",
  "bank-of-anthos": "bg-[linear-gradient(120deg,#98baaa,#d5eadf_55%,#aacaba)]",
  "payment-agent": "bg-[radial-gradient(ellipse_at_30%_0,#414a60,#161a22)]",
};
const zoom =
  "motion-safe:transition-transform motion-safe:duration-550 motion-safe:ease-out-quart motion-safe:group-hover/project:scale-[1.045]";
export function Cover({ project }: { project: (typeof projects)[number] }) {
  const bank = project.slug === "bank-of-anthos";
  return (
    <div
      className={
        "@container relative isolate col-span-full grid aspect-3/2 w-full place-items-center overflow-hidden rounded-[18px] " +
        backgrounds[project.slug]
      }
      aria-hidden="true"
    >
      <div className="absolute -inset-[30%] -z-10 bg-[repeating-linear-gradient(125deg,transparent_0_11%,#ffffff40_13%_16%,transparent_22%_27%,#53442c12_31%,transparent_35%)] blur-[2.5cqw]" />
      {project.cover ? (
        <div
          className={[
            zoom,
            "overflow-hidden rounded-[1.4cqw] shadow-[0_2cqw_4cqw_#34204526,0_0.4cqw_1cqw_#3420451a]",
            bank ? "mr-[10%] w-[77%]" : "w-[84%]",
          ].join(" ")}
        >
          <Image
            className="h-auto w-full"
            src={project.cover}
            alt=""
            width={1200}
            height={750}
            sizes="(max-width: 700px) 90vw, 540px"
          />
        </div>
      ) : (
        <div
          className={
            zoom +
            " w-[49%] -rotate-6 rounded-[2cqw] bg-[#fffdf9] py-[5cqw] text-center text-[2.8cqw] leading-normal text-[#222] shadow-[0_2cqw_5cqw_#12152055]"
          }
        >
          <span className="mx-auto mb-[2.5cqw] grid size-[10cqw] place-items-center rounded-full bg-[#d6f6e7] text-[#097953]">
            <Check className="size-[6cqw]" />
          </span>
          <b>{receipt.title}</b>
          <strong className="block text-[5.6cqw] tracking-[-0.04em]">
            {receipt.amount}
          </strong>
          <div className="mx-[4cqw] mt-[2.5cqw] border-t border-dashed border-[#c7c3ba] pt-[2.5cqw] text-[2.3cqw] text-[#606060]">
            {receipt.caption}
          </div>
        </div>
      )}
      {bank && (
        <Image
          className={
            zoom +
            " absolute top-[34%] right-[7%] h-auto w-[23%] rounded-[1.5cqw] shadow-[0_5px_25px_#112e2230]"
          }
          src={bankOverlay}
          width={185}
          height={300}
          alt=""
        />
      )}
    </div>
  );
}
