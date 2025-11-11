import Image from "next/image";
import Link from "next/link";
import Petlist from "./components/Petlist";
import MenuList from "./components/MenuList";
import { PiHouse } from "react-icons/pi";
import { CiStar } from "react-icons/ci";
import { LuMessageCircle } from "react-icons/lu";
import { Suspense } from "react";

import { IoPersonOutline } from "react-icons/io5";

export default function Home({ searchParams }) {
  return (
    <>
      {/* <div className="no-scrollbar flex gap-4 overflow-x-auto px-4 md:px-6">
        {["Alle", "Katte", "Hunde"].map((label) => (
          <button
            key={label}
            className="flex shrink-0 items-center gap-3 rounded-full border border-gray-300 px-4 py-2 text-sm font-medium text-gray-300"
          >
            <Image
              className="rounded-full object-cover"
              loading="eager"
              alt="cat"
              src="https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp"
              width={30}
              height={30}
            />
            {label}
          </button>
        ))}
      </div> */}
      <div className="no-scrollbar flex gap-4 overflow-x-auto px-4 md:px-6">
        <MenuList />
      </div>

      {/* <div className="m-4 grid grid-cols-2 gap-4">
        <Petlist />
      </div> */}
      <Suspense>
        <MenuListContainer searchParams={searchParams} />
      </Suspense>
      <div className="fixed bottom-0 left-0 mx-4 flex w-full justify-between bg-white py-4">
        <PiHouse size={20} />
        <CiStar size={20} />
        <LuMessageCircle size={20} />
        <IoPersonOutline size={20} />
      </div>
    </>
  );
}

async function MenuListContainer({ searchParams }) {
  const { category } = await searchParams;
  return (
    <div className="m-4 grid grid-cols-2 gap-4">
      <Petlist category={category} />
    </div>
  );
}
