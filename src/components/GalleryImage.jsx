import { Plus, X } from "lucide-react";

const GalleryImage = ({ images, setImages }) => {
  const handleupload = (e) => {
    const files = Array.from(e.target.files);

    const newImages = files.map((file) => ({
      id: crypto.randomUUID(),
      file,
      preview: URL.createObjectURL(file),
    }));
    console.log(newImages);
    setImages((prev) => [...prev, ...newImages]);

    e.target.value = null;
  };

  const removeImage = (id) => {
    setImages((prev) => prev.filter((img) => img.id !== id));
  };

  return (
    <>
      <div>
        <label className="text-sm font-semibold text-slate-700 mb-3 block">
          Gallery Images
        </label>
        <div className="flex flex-wrap gap-4">
          {/* image preview code here */}
          {images.map((img) => (
            <div
              key={img.id}
              className="relative w-32 h-32 border rounded-lg p-2 overflow-hidden"
            >
              <img
                src={img.preview}
                alt="gallery"
                className="w-full h-full object-cover"
              />
              {/* remove button here  */}
              <button
                className="absolute 
              top-2 right-2 bg-black/60 text-white rounded-full p-1 hover:bg shadow"
                onClick={() => removeImage(img.id)}
              >
                <X size={14} />
              </button>
            </div>
          ))}
          {/* upload box here  */}
          <label
            className="relative w-32 h-32 border-2 border-dashed border-slate-300
    rounded-lg flex flex-col items-center justify-center
    cursor-pointer hover:border-amber-500 text-slate-600"
          >
            <Plus className="w-6 h-6 mb-1" />
            <span className="text-xs">Add Image</span>

            <input
              type="file"
              multiple
              accept="image/*"
              className="absolute inset-0 opacity-0 cursor-pointer"
              onChange={handleupload}
            />
          </label>
        </div>
      </div>
    </>
  );
};

export default GalleryImage;
