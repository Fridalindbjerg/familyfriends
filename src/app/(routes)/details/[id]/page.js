import Link from "next/link";
import Image from "next/image";
import { CiStar } from "react-icons/ci";

import { IoIosArrowBack } from "react-icons/io";
import { Suspense } from "react";

async function Detail({ params }) {
  const { id } = await params;
  // console.log(id);
  const response = await fetch(`https://dummyjson.com/products/${id}`);
  const product = await response.json();
  // console.log(product);

  return (
    <article className="flex flex-col justify-center p-4">
      <div className="relative flex justify-center">
        <Image
          className="h-auto max-w-full rounded-lg"
          loading="eager"
          src={product.images[0]}
          width={300}
          height={200}
          alt="cute cat"
        ></Image>
        <div>
          <div className="absolute top-6 right-14 rounded-full bg-black/40 p-1">
            <CiStar size={20} color="black" />
          </div>
          <Link
            className="absolute top-6 left-14 rounded-full bg-black/40 p-1"
            href="/"
          >
            <IoIosArrowBack color="black" size={20} />
          </Link>
          <div className="absolute bottom-6 left-14 flex gap-2 rounded-xl bg-black/40 px-4 py-2">
            <Image
              className="h-auto max-w-full rounded-xl"
              src={product.thumbnail}
              width={50}
              height={50}
              alt={product.title}
            ></Image>
            <p className="text-white">{product.title}</p>
          </div>
        </div>
      </div>
      <div className="">
        <h1 className="text-2xl font-bold">{product.title}</h1>
        <div className="flex gap-2">
          {[
            product.brand,
            `$ ${product.price}`,
            `Weight: ${product.weight || "Unknown"} grams`,
          ].map((label) => (
            <button
              key={label}
              className="flex shrink-0 items-center gap-3 rounded-full border bg-white px-4 py-2 text-sm font-medium shadow-sm"
            >
              {label}
            </button>
          ))}
        </div>
        <p>{product.description}</p>
      </div>
      <button className="fixed bottom-0 left-0 w-full rounded-full bg-amber-300 px-4 py-4">
        Adopt me
      </button>
    </article>
  );
}

export default async function details({ params }) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Detail params={params} />
    </Suspense>
  );
}
