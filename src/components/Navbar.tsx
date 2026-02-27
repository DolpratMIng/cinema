import React from "react";
import Link from "next/link";

function Navbar() {
  return (
    <div className="h-16 w-full bg-[#0f172a] flex items-center justify-between border-b">
      <div className="flex items-center h-full p-6 text-xl text-white font-extrabold">
        <Link href="/folder1">Cinema Knowledge Collection</Link>
      </div>

      <div>
        <ul className="flex gap-x-10 mr-4 text-white font-bold">
          <li>
            <Link href="/topicplan">Topic Plan</Link>
          </li>
          <li>
            <a href="">Author</a>
          </li>
          <li>
            <a href="">About</a>
          </li>
          <li>
            <Link href="/dailyQuest" className="text-blue-600">
              Daily Quest
            </Link>
          </li>
          <li>
            <Link href="/bookmark" className="border-2 p-2 border-green-600">
              Bookmark
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Navbar;
