"use client";
import { useState, useRef, useEffect } from "react";

export default function Home() {
  const [activeTab, setActiveTab] = useState("About Me");
  const [images, setImages] = useState([
    "https://wallpapers.com/images/featured/beautiful-scenery-wnxju2647uqrcccv.jpg",
    "https://wallpapers.com/images/featured/beautiful-scenery-wnxju2647uqrcccv.jpg",
    "https://wallpapers.com/images/featured/beautiful-scenery-wnxju2647uqrcccv.jpg",
    "https://wallpapers.com/images/featured/beautiful-scenery-wnxju2647uqrcccv.jpg",
    "https://wallpapers.com/images/featured/beautiful-scenery-wnxju2647uqrcccv.jpg",
  ]);
  const [startIndex, setStartIndex] = useState(0);
  const containerRef = useRef(null);
  const [slideWidth, setSlideWidth] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        const img = containerRef.current.querySelector("img");
        if (img) setSlideWidth(img.offsetWidth + 20); // 20px gap
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [images]);

  const addImage = () => {
    const newImage = `https://wallpapers.com/images/featured/beautiful-scenery-wnxju2647uqrcccv.jpg?sig=${Math.random()}`;
    setImages([...images, newImage]);
  };

  const nextImage = () => {
    if (startIndex + 3 < images.length) setStartIndex(startIndex + 1);
  };

  const prevImage = () => {
    if (startIndex > 0) setStartIndex(startIndex - 1);
  };

  const content = {
    "About Me": "Hi, I’m Harsh Sharma — a web developer passionate about building user-friendly websites using React and Next.js.",
    "Experiences": "Built full-stack apps like TakeZaika, PassOp, and TipTap using Next.js, MongoDB, and Tailwind CSS.",
    "Recommended": "Dedicated, detail-oriented, and quick to learn new technologies.",
  };

  return (
    <main className="min-h-screen bg-gray-900 text-white flex justify-center items-start p-4 md:p-6">
      <div className="flex flex-col md:flex-row w-full max-w-5xl md:space-x-6 space-y-6 md:space-y-0">
        <div className="hidden md:block md:w-1/2"></div>

        <div className="w-full md:w-1/2 space-y-6">

          {/* About Section */}
          <div className="bg-gray-700 rounded-2xl p-6 shadow-2xl">
            <div className="flex flex-wrap gap-3 border-b border-gray-900 pb-2 mb-4">
              {["About Me", "Experiences", "Recommended"].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className="relative group pb-2 px-3 py-1 rounded-xl text-gray-400 transition-all duration-300"
                >
                  <span
                    className={`absolute inset-0 bg-gray-900 rounded-xl z-0 transition-all duration-500
                      ${activeTab === tab ? "w-full opacity-20" : "w-0 opacity-0 group-hover:w-full group-hover:opacity-20 shadow-2xl"}`}
                  ></span>
                  <span
                    className={`relative z-10 transition-colors duration-300 text-xl font-medium ${activeTab === tab ? "text-gray-300 font-medium" : "group-hover:text-white"}`}
                  >
                    {tab}
                  </span>
                </button>
              ))}
            </div>
            <p className="text-gray-300 text-lg">{content[activeTab]}</p>
          </div>

          <hr className="border-gray-500 my-6 w-[90%] m-auto" />

          {/* Gallery Section */}
          <div className="bg-gray-800 rounded-2xl p-6 shadow-lg">
            <div className="flex justify-between mb-4 gap-3 flex-wrap">
              <h2 className="text-xl font-semibold bg-black px-4 py-2 rounded-xl text-gray-200">Gallery</h2>
              <div className="flex gap-3 flex-wrap">
                <button
                  onClick={addImage}
                  className="text-lg bg-gray-600 py-2 px-3 border border-gray-700 ring-2 ring-gray-700 text-gray-200 rounded-3xl"
                >
                  + Add Image
                </button>
                <button
                  onClick={prevImage}
                  disabled={startIndex === 0}
                  className={`p-2 rounded-full bg-gray-700 hover:bg-gray-600 transition ${startIndex === 0 ? "opacity-40 cursor-not-allowed" : ""}`}
                >
                  <img className="rounded-lg" src="/left.gif" alt="" height={25} width={25} />
                </button>
                <button
                  onClick={nextImage}
                  disabled={startIndex + 3 >= images.length}
                  className={`p-2 rounded-full bg-gray-700 hover:bg-gray-600 transition ${startIndex + 3 >= images.length ? "opacity-40 cursor-not-allowed" : ""}`}
                >
                  <img className="rounded-lg" src="/right.gif" alt="" height={25} width={25} />
                </button>
              </div>
            </div>

            {/* Sliding Images Row */}
            <div className="overflow-hidden relative" ref={containerRef}>
              <div
                className="flex gap-5 transition-transform duration-500"
                style={{ transform: `translateX(-${startIndex * slideWidth}px)` }}
              >
                {images.map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt="Gallery"
                    className="rounded-lg h-28 w-28 md:h-30 md:w-34 object-cover hover:scale-105 transition-transform duration-300 hover:-rotate-5 shrink-0"
                  />
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
