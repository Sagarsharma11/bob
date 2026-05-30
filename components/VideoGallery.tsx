// "use client";

// import { useState, useEffect } from "react";
// import { FaPlay, FaTimes } from "react-icons/fa";

// type YouTubeVideo = {
//   type: "youtube";
//   id: string;
//   title: string;
// };

// type LocalVideo = {
//   type: "local";
//   src: string;
//   thumbnail?: string;
//   title: string;
// };

// type Video = YouTubeVideo | LocalVideo;

// const videos: Video[] = [
//   {
//     type: "youtube",
//     id: "RBp85wPr54o",
//     title: "Blasters of Bharat Match Highlight 1",
//   },
//   {
//     type: "youtube",
//     id: "tWttSoiljXQ",
//     title: "Blasters of Bharat Match Highlight 2",
//   },
//   {
//     type: "local",
//     src: "/video/practice.mp4",
//     thumbnail: "/video/practice-thumbnail.jpg", // optional, falls back to a placeholder
//     title: "Blasters of Bharat Catch Practice in PG",
//   },
// ];

// export default function VideoGallery() {
//   const [activeVideo, setActiveVideo] = useState<Video | null>(null);

//   useEffect(() => {
//     const handleKeyDown = (e: KeyboardEvent) => {
//       if (e.key === "Escape") setActiveVideo(null);
//     };
//     if (activeVideo) {
//       window.addEventListener("keydown", handleKeyDown);
//       document.body.style.overflow = "hidden";
//     } else {
//       document.body.style.overflow = "";
//     }
//     return () => {
//       window.removeEventListener("keydown", handleKeyDown);
//       document.body.style.overflow = "";
//     };
//   }, [activeVideo]);

//   return (
//     <>
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//         {videos.map((video) => {
//           const thumbnailSrc =
//             video.type === "youtube"
//               ? `https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`
//               : video.thumbnail ?? null;

//           return (
//             <div
//               key={video.type === "youtube" ? video.id : video.src}
//               className="group relative aspect-video w-full rounded-3xl overflow-hidden shadow-2xl border border-gray-100 dark:border-gray-800 bg-gray-200 dark:bg-gray-800 cursor-pointer"
//               onClick={() => setActiveVideo(video)}
//             >
//               {/* Thumbnail */}
//               {thumbnailSrc ? (
//                 <img
//                   src={thumbnailSrc}
//                   alt={video.title}
//                   className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
//                 />
//               ) : (
//                 // Fallback thumbnail for local videos without a poster image
//                 <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-gray-700 to-gray-900 transition-transform duration-500 group-hover:scale-105">
//                   <FaPlay className="w-10 h-10 text-gray-400 mb-3" />
//                   <span className="text-gray-400 text-sm px-4 text-center">{video.title}</span>
//                 </div>
//               )}

//               {/* Play Button Overlay */}
//               <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
//                 <div className="w-16 h-16 bg-orange-500/90 rounded-full flex items-center justify-center text-white shadow-xl backdrop-blur-sm transform transition-transform group-hover:scale-110">
//                   <FaPlay className="w-6 h-6 ml-1" />
//                 </div>
//               </div>

//               {/* Title Badge */}
//               <div className="absolute bottom-0 left-0 right-0 px-4 py-3 bg-gradient-to-t from-black/70 to-transparent">
//                 <p className="text-white text-sm font-medium line-clamp-1">{video.title}</p>
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       {/* Video Modal */}
//       {activeVideo && (
//         <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-12">
//           {/* Backdrop */}
//           <div
//             className="absolute inset-0 bg-black/90 backdrop-blur-sm"
//             onClick={() => setActiveVideo(null)}
//           />

//           {/* Modal Content */}
//           <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-end animate-modal-in">
//             {/* Close Button */}
//             <button
//               onClick={() => setActiveVideo(null)}
//               className="mb-4 text-white hover:text-orange-500 transition-colors bg-white/10 hover:bg-white/20 rounded-full p-2 backdrop-blur-md"
//               aria-label="Close modal"
//             >
//               <FaTimes className="w-6 h-6" />
//             </button>

//             {/* Video Container */}
//             <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black shadow-2xl border border-white/10">
//               {activeVideo.type === "youtube" ? (
//                 <iframe
//                   src={`https://www.youtube.com/embed/${activeVideo.id}?autoplay=1`}
//                   title={activeVideo.title}
//                   allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//                   allowFullScreen
//                   className="w-full h-full border-0"
//                 />
//               ) : (
//                 <video
//                   src={activeVideo.src}
//                   title={activeVideo.title}
//                   controls
//                   autoPlay
//                   className="w-full h-full"
//                   // Optional: show thumbnail as poster while loading
//                   poster={activeVideo.thumbnail}
//                 >
//                   Your browser does not support the video tag.
//                 </video>
//               )}
//             </div>

//             {/* Video Title */}
//             <p className="mt-3 text-white/70 text-sm self-start">{activeVideo.title}</p>
//           </div>
//         </div>
//       )}

//       <style jsx>{`
//         @keyframes modal-in {
//           from {
//             opacity: 0;
//             transform: scale(0.95) translateY(10px);
//           }
//           to {
//             opacity: 1;
//             transform: scale(1) translateY(0);
//           }
//         }
//         .animate-modal-in {
//           animation: modal-in 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
//         }
//       `}</style>
//     </>
//   );
// }

"use client";

import { useState, useEffect, useRef } from "react";
import { FaPlay, FaTimes } from "react-icons/fa";

type YouTubeVideo = {
  type: "youtube";
  id: string;
  title: string;
};

type LocalVideo = {
  type: "local";
  src: string;
  thumbnail?: string;
  title: string;
};

type Video = YouTubeVideo | LocalVideo;

const videos: Video[] = [
  {
    type: "youtube",
    id: "RBp85wPr54o",
    title: "Blasters of Bharat Match Highlight 1",
  },
  {
    type: "youtube",
    id: "tWttSoiljXQ",
    title: "Blasters of Bharat Match Highlight 2",
  },
  {
    type: "local",
    src: "/video/practice.mp4",
    title: "🏏 Captain's Safe Hands Challenge",
  },
];

// Custom hook: MP4 ka first frame canvas se extract karta hai
function useVideoThumbnail(src: string) {
  const [thumbnail, setThumbnail] = useState<string | null>(null);

  useEffect(() => {
    const video = document.createElement("video");
    video.src = src;
    video.crossOrigin = "anonymous";
    video.muted = true;
    video.playsInline = true;
    // 1 second pe seek karo taaki black frame na aaye
    video.currentTime = 1;

    const handleSeeked = () => {
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        setThumbnail(canvas.toDataURL("image/jpeg", 0.8));
      }
      video.remove();
    };

    video.addEventListener("seeked", handleSeeked);
    video.load();

    return () => {
      video.removeEventListener("seeked", handleSeeked);
    };
  }, [src]);

  return thumbnail;
}

// Local video card — thumbnail auto-generate hoti hai
function LocalVideoCard({
  video,
  onClick,
}: {
  video: LocalVideo;
  onClick: () => void;
}) {
  const autoThumbnail = useVideoThumbnail(video.src);
  const thumbnailSrc = video.thumbnail ?? autoThumbnail;

  return (
    <div
      className="group relative aspect-video w-full rounded-3xl overflow-hidden shadow-2xl border border-gray-100 dark:border-gray-800 bg-gray-900 cursor-pointer"
      onClick={onClick}
    >
      {thumbnailSrc ? (
        <img
          src={thumbnailSrc}
          alt={video.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        // Thumbnail generate hone tak skeleton loader
        <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 animate-pulse" />
      )}

      {/* Play button overlay */}
      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
        <div className="w-16 h-16 bg-orange-500/90 rounded-full flex items-center justify-center text-white shadow-xl backdrop-blur-sm transform transition-transform group-hover:scale-110">
          <FaPlay className="w-6 h-6 ml-1" />
        </div>
      </div>

      {/* Title badge */}
      <div className="absolute bottom-0 left-0 right-0 px-4 py-3 bg-gradient-to-t from-black/70 to-transparent">
        <p className="text-white text-sm font-medium line-clamp-1">{video.title}</p>
      </div>
    </div>
  );
}

export default function VideoGallery() {
  const [activeVideo, setActiveVideo] = useState<Video | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    if (activeVideo) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeVideo]);

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {videos.map((video) => {
          const key = video.type === "youtube" ? video.id : video.src;

          if (video.type === "local") {
            return (
              <LocalVideoCard
                key={key}
                video={video}
                onClick={() => setActiveVideo(video)}
              />
            );
          }

          // YouTube card
          return (
            <div
              key={key}
              className="group relative aspect-video w-full rounded-3xl overflow-hidden shadow-2xl border border-gray-100 dark:border-gray-800 bg-gray-200 dark:bg-gray-800 cursor-pointer"
              onClick={() => setActiveVideo(video)}
            >
              <img
                src={`https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`}
                alt={video.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                <div className="w-16 h-16 bg-orange-500/90 rounded-full flex items-center justify-center text-white shadow-xl backdrop-blur-sm transform transition-transform group-hover:scale-110">
                  <FaPlay className="w-6 h-6 ml-1" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 px-4 py-3 bg-gradient-to-t from-black/70 to-transparent">
                <p className="text-white text-sm font-medium line-clamp-1">{video.title}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Video Modal */}
      {activeVideo && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-12">
          <div
            className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            onClick={() => setActiveVideo(null)}
          />
          <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-end animate-modal-in">
            <button
              onClick={() => setActiveVideo(null)}
              className="mb-4 text-white hover:text-orange-500 transition-colors bg-white/10 hover:bg-white/20 rounded-full p-2 backdrop-blur-md"
              aria-label="Close modal"
            >
              <FaTimes className="w-6 h-6" />
            </button>

            <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black shadow-2xl border border-white/10">
              {activeVideo.type === "youtube" ? (
                <iframe
                  src={`https://www.youtube.com/embed/${activeVideo.id}?autoplay=1`}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : (
                <video
                  src={activeVideo.src}
                  title={activeVideo.title}
                  controls
                  autoPlay
                  className="w-full h-full"
                  poster={activeVideo.thumbnail}
                >
                  Your browser does not support the video tag.
                </video>
              )}
            </div>

            <p className="mt-3 text-white/70 text-sm self-start">{activeVideo.title}</p>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes modal-in {
          from { opacity: 0; transform: scale(0.95) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        .animate-modal-in {
          animation: modal-in 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </>
  );
}