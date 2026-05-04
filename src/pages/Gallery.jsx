import { useState } from "react";
import GalleryGrid from "../components/GalleryGrid";
import { useGallery } from "../hooks/useContent";

export default function Gallery() {
  const { images, loading } = useGallery();
  const [selected, setSelected] = useState(null);
  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold text-dark-brown mb-8">
        Project Gallery
      </h1>
      <GalleryGrid images={images} onImageClick={setSelected} />
      {selected && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
          onClick={() => setSelected(null)}
        >
          <img
            src={selected.src}
            alt={selected.alt}
            className="max-w-full max-h-[80vh] rounded-lg shadow-lg border-8 border-honey-gold"
          />
        </div>
      )}
    </div>
  );
}
