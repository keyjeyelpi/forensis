import sunset from "../public/sunset.jpg";

import Image from "next/image";
import Breadcrumb from "./components/breadcrumb";
import { TbArrowRight, TbCircleCheck } from "react-icons/tb";

export default function Home() {
  const items = [
    { e: "No cost and no obligation", t: "until retention" },
    { e: "Fully Vetted & Courtroom-Ready Experts in Construction." },
    { e: "Complete privacy.", t: "Your case is in good hands." },
  ];

  const epa = [
    {
      image: sunset,
      title: "Construction Delay",
    },
    {
      text: "A construction delays expert specializes in analyzing project schedules, identifying causes of delays, and determining their impact on project costs and completion.",
    },
  ];

  return (
    <div className="font-sans max-w-6xl mx-auto dark:bg-black">
      <Breadcrumb
        items={[
          {
            label: "Browse Discipline",
          },
          {
            label: "Expertise",
          },
        ]}
      />
      <main>
        <article className="flex flex-col-reverse md:flex-row justify-between gap-8 mt-8">
          <section className="flex-1 flex flex-col justify-between">
            <h4 className="text-[40px] font-semibold">
              Find the Right Construction Expert Witness
            </h4>
            <ul>
              {items.map((item) => {
                return (
                  <li key={item.e} className="mt-2">
                    <div className="flex align-center text-[16px] gap-2">
                      <TbCircleCheck size={24} />
                      <span>
                        <b>{item.e}</b> {item.t}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="flex flex-col md:flex-row justify-stretch align-center gap-6">
              <button className="uppercase bg-blue-500 text-white rounded py-2 px-4">
                Request an Expert
              </button>
              <button className="uppercase bg-blue-500 text-white rounded py-2 px-4">
                Explore Expert Profiles
              </button>
            </div>
          </section>
          <section>
            <Image
              src={sunset}
              alt="construction expert witness"
              width={480}
              className="rounded-xl"
            />
          </section>
        </article>
        <article className="mt-8">
          <h2 className="text-[24px] font-extrabold leading-[60px]">
            Why Your Case Needs a Construction Expert Witness
          </h2>
          <p>
            Construction disputes frequently involve defects, contract issues,
            project delays, safety violations, and cost overruns. A
            qualified construction expert witness provides testimony on matters
            such as building codes, industry standards, engineering practices,
            and project management. Their expertise is essential in clarifying
            liability, assessing damages, and supporting attorneys in both
            plaintiff and defense cases.
          </p>
          <p>
            For over 30 years, ForensisGroup has been trusted by attorneys
            nationwide to connect them with courtroom-ready experts. With no
            cost until retention, we ensure access to professionals who deliver
            credible, fact-based testimony.
          </p>
        </article>
        <article className="mt-8">
          <h2 className="text-[24px] font-extrabold leading-[60px]">
            Expertise and Practice Areas
          </h2>
          <section className="flex gap-8">
            {epa.map((area) => {
              return (
                <div
                  className={`relative bg-center bg-cover ${
                    area.image ? "" : "bg-black"
                  } h-[193px] w-[276px] rounded-xl`}
                  style={
                    area.image
                      ? {
                          backgroundImage: `url(${area.image.src})`,
                        }
                      : {}
                  }
                >
                  {area.title && (
                    <div className="absolute bottom-0 left-0 p-4 flex">
                      <h3 className="text-white w-full font-bold text-[20px]">
                        {area.title}
                      </h3>
                      <TbArrowRight size={32} className="text-white" />
                    </div>
                  )}
                  {area.text && (
                    <div className="p-4">
                      <p className="text-white">{area.text}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </section>
        </article>
      </main>
    </div>
  );
}
