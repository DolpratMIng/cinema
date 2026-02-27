import React from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

function page() {
  return (
    <div className="bg-background min-h-screen flex flex-col items-center">
      <div className="p-5 text-white font-bold text-3xl mb-10">
        Welcome to Next.js Topic
      </div>
      <div className="grid grid-cols-3 border border-white w-[80%] min-h-screen rounded-lg backdrop-blur bg-[rgba(0,0,0,0.3)] p-5 justify-items-center">
        <Button className="border-green-400 bg-sky-500 text-lg text-black font-bold w-32 p-5">
          <Link href="/comSci/nextjs/useState">usestate</Link>
        </Button>
        <Button className="border-green-400 bg-sky-500 text-lg text-black font-bold w-32 p-5">
          <Link href="/comSci/nextjs/useEffect">useEffect</Link>
        </Button>
        <Button className="border-green-400 bg-sky-500 text-lg text-black font-bold w-32 p-5">
          <Link href="/comSci/nextjs/useRef">useRef</Link>
        </Button>
        <Button className="border-green-400 bg-sky-500 text-lg text-black font-bold w-32 p-5">
          <Link href="">problem 1</Link>
        </Button>
      </div>
    </div>
  );
}

export default page;
