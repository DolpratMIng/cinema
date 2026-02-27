import React from "react";

function page() {
  return (
    <div className="bg-nobletruth bg-center flex flex-col items-center min-h-screen w-[100%]">
      <div className="w-36 h-24 bg-opacity-20 mt-28 text-4xl flex items-center justify-center text-green-600 font-bold">
        อริยสัจ 4
      </div>
      <div className="w-[80%] h-80 border border-gray-500 mt-5 bg-gray-500 bg-opacity-70 text-2xl text-green-800 font-bold backdrop-blur-sm">
        <ol className="list-decimal list-inside flex flex-col gap-y-10 justify-center">
          <li className="mt-5">ทุกข์ - สภาวะแห่งความไม่สบายกาย ไม่สบายใจ</li>
          <li>สมุทัย - ความทะยานอยากซึ่งทำให้เกิดทุกข์ ซึ่งทำให้มีภพอีก</li>
          <li>
            นิโรจ - สภาวะที่ความทุกข์ทั้งหลายนั้น ดับสูญโดยสิ้นเชิง เป็นความสละ
            ความวาง ความปล่อย
          </li>
          <li>
            มรรค - แนวปฏิบัติที่นำไปสู่นิโรธซึ่งก็คือ
            <a
              href="https://www.trueplookpanya.com/learning/detail/34840"
              className="underline text-blue-700"
            >
              มรรคมีองค์ 8
            </a>
          </li>
        </ol>
      </div>
    </div>
  );
}

export default page;
