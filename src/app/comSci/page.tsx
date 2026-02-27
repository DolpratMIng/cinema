"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

function page() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center">
      <div className="h-[30%] flex justify-center text-white text-3xl font-bold pt-3 p-5 mb-10">
        Welcome to CS topic
      </div>
      <div className="w-[80%] min-h-screen grid grid-cols-3 justify-items-center text-white text-xl border border-gray-400 backdrop-blur bg-[rgba(0,0,0,0.3)] rounded-lg p-5">
        <Button className="border-green-400 bg-sky-500 text-lg text-black font-bold w-32 p-5">
          <Link href="/comSci/nextjs">Nextjs/React</Link>
        </Button>
        <Button className="border-green-400 bg-sky-500 text-lg text-black font-bold w-32 p-5">
          <Link href="">GitHub</Link>
        </Button>
        <Button className="border-green-400 bg-sky-500 text-lg text-black font-bold w-32 p-5">
          <Link href="">Vercel</Link>
        </Button>
        <Button className="border-green-400 bg-sky-500 text-lg text-black font-bold w-32 p-5">
          <Link href="/comSci/javascript">Javascript</Link>
        </Button>
        <Button className="border-green-400 bg-sky-500 text-lg text-black font-bold w-32 p-6">
          <Link href="/comSci/dataStructure">Data Structure</Link>
        </Button>
      </div>
    </div>
  );
}

export default page;
