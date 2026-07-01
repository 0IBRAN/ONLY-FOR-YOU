// import { useState } from "react";
// import { Heart, X, Camera } from "lucide-react";

// export function Gallery() {
//   const [active, setActive] = useState<number | null>(null);
//   const photos = Array.from({ length: 20 }, (_, i) => i);

//   return (
//     <section id="gallery" className="relative py-28 px-6">
//       <div className="max-w-7xl mx-auto">
//         <header className="text-center mb-16">
//           <p className="font-script text-2xl text-gradient-romantic mb-3">moments captured</p>
//           <h2 className="font-display text-5xl md:text-6xl font-light">Photo <em className="shimmer-gold">Gallery</em></h2>
//         </header>

//         <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
//           {photos.map((i) => (
//             <button
//               key={i}
//               onClick={() => setActive(i)}
//               className="group relative aspect-square glass rounded-2xl overflow-hidden hover:scale-105 transition-all duration-500 hover:glow-pink"
//             >
//               <div className="absolute inset-0 flex items-center justify-center">
//                 <Camera className="w-8 h-8 text-pink/40 group-hover:scale-0 transition-transform duration-300" />
//               </div>
//               <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500"
//                    style={{ background: "linear-gradient(135deg, oklch(0.75 0.2 350 / 30%), oklch(0.85 0.14 85 / 20%))" }}>
//                 <Heart className="w-10 h-10 text-white fill-pink animate-pulse" />
//               </div>
//               <span className="absolute bottom-2 right-2 text-xs text-muted-foreground/60">#{i + 1}</span>
//             </button>
//           ))}
//         </div>
//       </div>

//       {active !== null && (
//         <div
//           className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-xl animate-in fade-in"
//           onClick={() => setActive(null)}
//         >
//           <button onClick={() => setActive(null)} className="absolute top-6 right-6 w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-pink/20 transition">
//             <X className="w-5 h-5" />
//           </button>
//           <div className="relative max-w-3xl w-full aspect-[4/3] glass-pink rounded-3xl flex items-center justify-center glow-pink">
//             <div className="text-center">
//               <Heart className="w-20 h-20 mx-auto mb-4 text-pink fill-pink/30" />
//               <p className="font-display text-3xl">Photo #{active + 1}</p>
//               <p className="text-muted-foreground mt-2">Add your beautiful memory here</p>
//             </div>
//           </div>
//         </div>
//       )}
//     </section>
//   );
// }

import { useState } from "react";
import { X } from "lucide-react";

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  const photos = [
  
    "/photos/1.jpg.jpg",
    "/photos/2.jpg.jpg",
    "/photos/3.jpg.jpg",
    "/photos/4.jpg.jpg",
    "/photos/5.jpg.jpg",
    "/photos/6.jpg.jpg",
    "/photos/7.jpg.jpg",
    "/photos/8.jpg.jpg",
    "/photos/9.jpg.jpg",
    "/photos/10.jpg.jpg",
    "/photos/11.jpg.jpg",
    "/photos/12.jpg.jpg",
    "/photos/13.jpg.jpg",
    "/photos/14.jpg.jpg",
    "/photos/15.jpg.jpg",
    "/photos/16.jpg.jpg",
    "/photos/17.jpg.jpg",
    "/photos/18.jpg.jpg",
    "/photos/19.jpg.jpg",
    "/photos/20.jpg.jpg",
   
  ];

  return (
    <section id="gallery" className="relative py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-16">
          <p className="font-script text-2xl text-gradient-romantic mb-3">
            Our Beautiful Memories
          </p>
          <h2 className="font-display text-5xl md:text-6xl font-light">
            Photo <em className="shimmer-gold">Gallery</em>
          </h2>
        </header>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {photos.map((photo, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className="group relative aspect-square rounded-2xl overflow-hidden hover:scale-105 transition-all duration-500"
            >
              <img
                src={photo}
                alt={`Photo ${i + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />

              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <span className="absolute bottom-2 right-2 text-xs text-white bg-black/40 px-2 py-1 rounded-full">
                #{i + 1}
              </span>
            </button>
          ))}
        </div>
      </div>

      {active !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setActive(null)}
        >
          <button
            className="absolute top-6 right-6 bg-white/20 rounded-full p-3"
            onClick={() => setActive(null)}
          >
            <X className="w-6 h-6 text-white" />
          </button>

          <img
            src={photos[active]}
            alt="Memory"
            className="max-w-full max-h-full rounded-3xl"
          />
        </div>
      )}
    </section>
  );
}