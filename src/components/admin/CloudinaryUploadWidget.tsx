'use client';

import { CldUploadWidget } from 'next-cloudinary';
import { ImagePlus } from 'lucide-react';

// This component receives the cloud name and upload preset as props
interface CloudinaryUploadWidgetProps {
  onUpload: (result: any) => void;
  uploadPreset: string;
  cloudName: string; // The cloud name is now a required prop
}

export default function CloudinaryUploadWidget({
  onUpload,
  uploadPreset,
  cloudName,
}: CloudinaryUploadWidgetProps) {
  
  // If the cloudName prop is missing, we can't render the widget.
  if (!cloudName) {
    return <p className="text-red-500">Cloudinary Cloud Name is not configured.</p>;
  }

  return (
    <CldUploadWidget
      cloudName={cloudName} // We pass the prop here
      onUpload={onUpload}
      uploadPreset={uploadPreset}
    >
      {({ open }) => (
        <button
          type="button"
          onClick={() => open()}
          className="flex items-center gap-2 p-4 border-2 border-dashed rounded-md text-gray-600 hover:bg-gray-100"
        >
          <ImagePlus className="h-4 w-4" />
          Upload an Image
        </button>
      )}
    </CldUploadWidget>
  );
}