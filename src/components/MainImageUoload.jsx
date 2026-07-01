import { Upload, X } from "lucide-react";

const MainImageUoload = ({ image, setImage }) => {
  const handleSelectImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImage({
      file,
      preView: URL.createObjectURL(file),
    });
  };

  const handleRemoveImage = () => {
    URL.revokeObjectURL(image.preView);
    setImage(null);
  };

  return (
    <>
      <div className="block text-sm font-medium mb-2">
        <label className="text-sm font-semibold text-slate-700 mb-3 block">
          Main Product Image
        </label>
        <div
          className="h-48 border-2 border-dashed border-slate-300 rounded-md
                   flex items-center justify-center cursor-pointer
                   hover:border-amber-500 relative"
        >
          <input
            type="file"
            accept="image/*"
            className="absolute inset-0 opacity-0 cursor-pointer"
            onChange={handleSelectImage}
          />
          {!image && (
            <div className="flex flex-col items-center text-slate-500">
              <Upload className="w-8 h-8 mb-2" />
              <span className="text-sm">Click to upload</span>
            </div>
          )}
          {image && (
            <>
              <img
                src={image.preView}
                alt="main"
                className="w-full h-full object-contain rounded-md"
              />
              <button
                type="button"
                onClick={handleRemoveImage}
                className="absolute top-2 right-2 bg-black/60 text-white p-1 rounded-full"
              >
                <X size={16} />
              </button>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default MainImageUoload;
