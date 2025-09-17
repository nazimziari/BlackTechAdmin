'use client';

import { CldUploadWidget } from 'next-cloudinary';
import Image from 'next/image';
import { ImagePlus, Trash2 } from 'lucide-react';

interface ImageUploadProps {
  value: string[];
  onChange: (url: string) => void;
  onRemove: (url: string) => void;
}

export default function ImageUpload({ value, onChange, onRemove }: ImageUploadProps) {
  const onUploadSuccess = (result: any) => {
    // This function is called when the upload is successful.
    onChange(result.info.secure_url);
  };

  return (
    <div>
      <div className="mb-4 flex items-center gap-4 flex-wrap">
        {value.map((url) => (
          <div key={url} className="relative w-[200px] h-[200px] rounded-md overflow-hidden">
            <div className="z-10 absolute top-2 right-2">
              <button
                type="button"
                onClick={() => onRemove(url)}
                className="p-1.5 bg-red-600 text-white rounded-full shadow-md hover:bg-red-700 transition"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <Image fill className="object-cover" alt="Uploaded Image" src={url} />
          </div>
        ))}
      </div>
      
      {/* --- THE FIX IS HERE --- */}
      {/* Changed 'onsuccess' to the correct camelCase 'onSuccess' */}
      <CldUploadWidget uploadPreset="ml_default" onSuccess={onUploadSuccess}>
        {({ open }) => {
          return (
            <button
              type="button"
              onClick={() => open()}
              className="flex items-center gap-2 p-4 border-2 border-dashed rounded-md text-gray-600 hover:bg-gray-100 transition"
            >
              <ImagePlus className="h-4 w-4" />
              Upload an Image
            </button>
          );
        }}
      </CldUploadWidget>
    </div>
  );
}