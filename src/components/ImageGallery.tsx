import "./image-gallery.css";

interface ImageGalleryType {
  title: string;
  path: string;
}

function ImageGallery({ title, path }: ImageGalleryType) {
  return (
    <div className="flex gap-x-1">
      <img
        className="w-14 cursor-pointer rounded-xl bg-red-600"
        src={`/${path}`}
        alt={title}
      />
    </div>
  );
}

export default ImageGallery;
