export default function GalleryGrid({ images, onImageClick }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {images.map((img, idx) => (
        <div key={idx} className="relative group cursor-pointer" onClick={() => onImageClick(img)}>
          <img src={img.src} alt={img.alt} className="rounded-lg object-cover w-full h-40 group-hover:opacity-80 transition" />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black bg-opacity-30 rounded-lg transition">
            <span className="text-cream font-semibold">Click to enlarge</span>
          </div>
        </div>
      ))}
    </div>
  );
}
