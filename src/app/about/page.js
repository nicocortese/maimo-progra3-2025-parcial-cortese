"use client";
import { useState } from "react";
import Image from "next/image";

export default function page() {
  const [showImage, setShowImage] = useState(false);

  const verImage = () => {
    setShowImage(true);
  };

  const hobbies = [];

  return (
    <div className="max-w-[1200px] h-[1000px] my-8 mx-auto pt-11 bg-[#F17EB8] rounded-2xl">
      <h1 className="text-4xl flex justify-center mx-4 font-bold text-[#1e1e1e]">
        Nicolás Cortese
      </h1>

      <div class="image_container">
        {!showImage ? (
          <button onClick={() => verImage()}
          className="bg-slate-100 text-[#f17eb8] rounded-lg p-2 flex justify-center hover:bg-stone-900">Ver imagen</button>
        ) : (
          <img
            src="/assets/leo.jpeg"
            className="flex justify-center mx-auto my-0 pt-5 rounded-3xl drop-shadow-xl w-[900px] h-[450px]"
          />
        )}
      </div>

      <div class="content_container">
        <p className="flex justify-start m-10 text-xl w-[900px]">
          No sé que decir, yo solo sé que no sé que hago haciendo esto. Yo
          quería jugar al fútbol de chico.
        </p>
      </div>
    </div>
  );
}
