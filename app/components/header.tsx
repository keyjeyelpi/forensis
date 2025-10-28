import Image from "next/image";
import logo from "../../public/logo.png";
import { TbSearch } from "react-icons/tb";
import Link from "next/link";

const Header = () => {
  const urls = [
    {
      title: "Browse Discipline",
      url: "",
    },
    {
      title: "How It Works",
      url: "",
    },
    {
      title: "Giving Back",
      url: "",
    },
    {
      title: "Resources",
      url: "",
    },
    {
      title: "About Us",
      url: "",
    },
  ];

  return (
    <header className="sticky top-0">
      <section className="bg-gray-900 text-white flex justify-center p-2 text-sm">
        <span className="capitalize text-[24px] font-bold">
          Nothing But the Truth
        </span>
      </section>
      <section className="bg-gray-200 text-blue-500 flex justify-end py-2 px-8 text-sm gap-8">
        <Link href="" className="font-bold flex gap-2 align-center">
          <TbSearch style={{ marginTop: 2 }} />
          <span>Search Expertise</span>
        </Link>
        <Link href="tel:(800) 555-5422" className="font-bold">(800) 555-5422</Link>
      </section>
      <section className="hidden md:flex justify-between items-center p-8 bg-white">
        <div id="left" className="flex justify-between items-center gap-16">
          <Image src={logo} alt="logo" height={48} />
          <ul className="flex justify-between items-center gap-4">
            {urls.map((url) => {
              return (
                <li>
                  <a href={url.url}>{url.title}</a>
                </li>
              );
            })}
          </ul>
        </div>
        <div id="right">
          <button className="uppercase py-3 px-8 bg-blue-500 text-white rounded font-[18px]">
            Request an Expert
          </button>
        </div>
      </section>
    </header>
  );
};

export default Header;
