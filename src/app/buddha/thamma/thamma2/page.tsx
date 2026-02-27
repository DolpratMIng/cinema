import React from "react";

function page() {
  return (
    <div className="bg-purple-600 min-h-screen">
      <div className="text-center p-4 mb-4">
        <h2 className="text-4xl font-bold text-red-500">อิทธิบาท 4</h2>
      </div>

      <div className="h-full w-full flex mb-4">
        <div className="w-1/2">
          <img
            src="../../../../chanta.jpg"
            alt=""
            className="w-full h-auto rounded-lg"
          />
        </div>
        <div className="w-1/2 flex flex-col justify-center items-center bg-green-400 rounded-lg">
          <div className="text-center p-4 mb-4 flex flex-col justify-center items-center">
            <p className="text-3xl text-pink-500">ฉันทะ</p>
            <p className="text-2xl text-white">
              ความรัก พอใจในสิ่งที่มีอยู่หรือสิ่งที่ทำ
            </p>
          </div>
        </div>
      </div>

      <div className="h-full w-full flex mb-4">
        <div className="w-1/2 flex flex-col justify-center items-center bg-green-400 rounded-lg">
          <div className="text-center p-4 mb-4 flex flex-col justify-center items-center">
            <p className="text-3xl text-pink-500">วิริยะ</p>
            <p className="text-2xl text-white">
              ความพากเพียรและความขยันอย่างต่อเนื่อง
            </p>
          </div>
        </div>
        <div className="w-1/2">
          <img
            src="../../../../Wiriya.jpg"
            alt=""
            className="w-full h-auto rounded-lg"
          />
        </div>
      </div>

      <div className="h-full w-full flex mb-4">
        <div className="w-1/2">
          <img
            src="../../../../jitta.jpg"
            alt=""
            className="w-full h-auto rounded-lg"
          />
        </div>
        <div className="w-1/2 flex flex-col justify-center items-center bg-green-400 rounded-lg">
          <div className="text-center p-4 mb-4 flex flex-col justify-center items-center">
            <p className="text-3xl text-pink-500">จิตตะ</p>
            <p className="text-2xl text-white">
              ความเอาใจใส่ มุ่งมั่น และรับผิดชอบสิ่งนั้นๆ
            </p>
          </div>
        </div>
      </div>

      <div className="h-full w-full flex mb-4">
        <div className="w-1/2 flex flex-col justify-center items-center bg-green-400 rounded-lg">
          <div className="text-center p-4 mb-4 flex flex-col justify-center items-center">
            <p className="text-3xl text-pink-500">วิมังสา</p>
            <p className="text-2xl text-white">
              ความตระหนักไตร่ตรองถึงเหตุและผลด้วยปัญญา
            </p>
          </div>
        </div>
        <div className="w-1/2">
          <img
            src="../../../../wimangsa.jpg"
            alt=""
            className="w-full h-auto rounded-lg"
          />
        </div>
      </div>
    </div>
  );
}

export default page;
