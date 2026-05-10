import React from "react";

function page() {
  return (
    <div className="bg-amber-400 min-h-screen">
      <div className="w-full flex">
        <img className="w-1/2 h-[700px]" src="../../../../lumbini.jpg" alt="" />
        <div className="w-1/2 flex flex-col items-center">
          <div className="text-3xl font-bold text-center leading-relaxed">
            1. ลุมพินีวัน (Lumbini Vana) : สถานที่ประสูติ
          </div>
          <div className="text-2xl leading-relaxed text-pretty w-[90%] h-full">
            ลุมพินีวัน หรือ อุทยานลุมพินี ตั้งอยู่ในเขตประเทศเนปาล
            ซึ่งเป็นสถานที่ประสูติของพระพุทธเจ้า เมื่อประสูติแล้ว
            พระราชกุมารนั้นทรงพระดำเนินได้ 7 ก้าวทันที พร้อมทั้งเปล่งอาสภิวาจา
            ว่า &ldquo;เราเป็นผู้เลิศ เป็นผู้เจริญ เป็นผู้ประเสริฐที่สุดแห่งโลก
            การเกิดของเราครั้งนี้เป็นครั้งสุดท้าย บัดนี้ภพใหม่ไม่มีอีกแล้ว&rdquo;
          </div>
        </div>
      </div>
      <div className="w-full flex">
        <div className="w-1/2 flex flex-col items-center">
          <div className="text-3xl font-bold text-center leading-relaxed">
            2. พุทธคยา (Bodhgaya) : สถานที่ตรัสรู้
          </div>
          <div className="text-2xl leading-relaxed text-pretty w-[90%] h-full">
            พุทธคยา ที่ถือเป็นสถานที่ตรัสรู้ของพระพุทธเจ้า
            ตั้งอยู่ในเขตตำบลพุทธคยา จังหวัดคยา ประเทศอินเดีย โดยมี วิหารตรัสรู้
            ซึ่งเป็นโบราณสถานที่มีความเก่าแก่และสมบูรณ์ที่สุด รวมถึง
            ต้นศรีมหาโพธิ์ ที่แผ่กิ่งก้านสาขา ดูร่มรื่น
            และมีอายุเก่าแก่มากกว่าร้อยปี
          </div>
        </div>
        <img
          className="w-1/2 h-[700px]"
          src="../../../../bodhgaya.jpg"
          alt=""
        />
      </div>
      <div className="w-full flex">
        <img className="w-1/2 h-[700px]" src="../../../../sarnath.jpg" alt="" />
        <div className="w-1/2 flex flex-col items-center">
          <div className="text-3xl font-bold text-center leading-relaxed">
            3. สารนาถ (Sarnath) : สถานที่แสดงปฐมเทศนา
          </div>
          <div className="text-2xl leading-relaxed text-pretty w-[90%] h-full">
            สารนาถ หรือที่รู้จักกันในชื่อ ป่าอิสิปตนมฤคทายวัน
            เป็นสถานที่ที่พระพุทธเจ้าทรงแสดงปฐมเทศนาเป็นครั้งแรก
            ตั้งอยู่ใกล้กับเมืองสารนาถ ประเทศอินเดีย และมี ธัมเมกขสถูป
            ที่ถูกสร้างขึ้นเพื่อรำลึกถึงคราวที่พระพุทธเจ้า
            ทรงปรารถนาให้พระอรหันต์ทั้ง 60 รูป ออกไปเผยแผ่ศาสนา
          </div>
        </div>
      </div>
      <div className="w-full flex">
        <div className="w-1/2 flex flex-col items-center">
          <div className="text-3xl font-bold text-center leading-relaxed">
            4. กุสินารา (Kushinagar) : สถานที่ปรินิพพาน
          </div>
          <div className="text-2xl leading-relaxed text-pretty w-[90%] h-full">
            {" "}
            กุสินารา ประเทศอินเดีย เป็นที่ตั้งของ สาลวโนทยาน
            สถานที่ที่พระพุทธเจ้าทรงแสดงธรรมเป็นครั้งสุดท้าย ก่อนเสด็จปรินิพพาน
          </div>
        </div>
        <img
          className="w-1/2 h-[700px]"
          src="../../../../kushinagar.jpg"
          alt=""
        />
      </div>
    </div>
  );
}

export default page;
