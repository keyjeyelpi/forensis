import Image from "next/image";

export default function Home() {

  const items = [
    {e:"No cost and no obligation", t: "until retention"},
    {e:"Fully Vetted & Courtroom-Ready Experts in Construction."},
    {e: "Complete privacy.", t: "Your case is in good hands."}
  ]

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main>
          <h4>
            Find the Right
          </h4>
          <h4>
            Construction Expert Witness
          </h4>
          <ul>
            {
              items.map((item) =>{
                return <li>
                  {item.e} {item.t}
                </li>
              })
            }
          </ul>
      </main>

    </div>
  );
}
