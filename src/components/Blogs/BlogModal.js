import React, { useEffect, useState } from 'react';
import { FiX } from 'react-icons/fi';

const BlogModal = ({ onClose, onSubmit, initialData }) => {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    tags: '',
    feature_image: null,
  });

  const [previewUrl, setPreviewUrl] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        content: initialData.content || '',
        tags: initialData.tags?.join(', ') || '',
        feature_image: null,
      });

      if (initialData.feature_image) {
  const cleanUrl = initialData.feature_image.replace('\\', '/');
  const finalUrl = cleanUrl.startsWith('http')
    ? cleanUrl
    : `https://backend.sevenfinancials.in/${cleanUrl}`;
  setPreviewUrl(finalUrl);
}

    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'feature_image' && files.length > 0) {
      setFormData((prev) => ({
        ...prev,
        feature_image: files[0],
      }));
      setPreviewUrl(URL.createObjectURL(files[0]));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const { title, content, tags, feature_image } = formData;
    const tagList = tags.split(',').map((t) => t.trim()).filter(Boolean);

    try {
      if (feature_image instanceof File) {
        // User uploaded a new image
        const payload = new FormData();
        payload.append('title', title.trim());
        payload.append('content', content.trim());
        tagList.forEach((tag) => payload.append('tags', tag));
        payload.append('feature_image', feature_image, feature_image.name);
        await onSubmit(payload);
      } else {
        // Send as JSON, with feature_image as string (URL, name, or empty)
        const payload = {
          title: title.trim(),
          content: content.trim(),
          tags: tagList,
          feature_image: feature_image || ""
        };
        await onSubmit(payload);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const removeImage = () => {
    setFormData((prev) => ({ ...prev, feature_image: null }));
    setPreviewUrl(null);
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center px-4">
      <div className="relative w-full max-w-2xl bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl p-6 text-white">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white hover:text-red-400 transition"
          disabled={isSubmitting}
        >
          <FiX size={22} />
        </button>

        <h2 className="text-2xl font-semibold mb-6 text-center">
          {initialData ? '✏️ Edit Blog' : '➕ Add New Blog'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="text-sm font-medium">Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full mt-1 px-4 py-2 bg-white/20 border border-white/30 rounded-lg focus:outline-none"
              placeholder="Enter blog title"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Content</label>
            <textarea
              name="content"
              value={formData.content}
              onChange={handleChange}
              required
              rows={6}
              className="w-full mt-1 px-4 py-2 bg-white/20 border border-white/30 rounded-lg resize-none focus:outline-none"
              placeholder="Write the blog content here..."
            />
          </div>

          <div>
            <label className="text-sm font-medium">Tags (comma-separated)</label>
            <input
              type="text"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="e.g. investing, finance, sip"
              className="w-full mt-1 px-4 py-2 bg-white/20 border border-white/30 rounded-lg"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Feature Image</label>
            <input
              type="file"
              name="feature_image"
              accept="image/*"
              onChange={handleChange}
              className="w-full mt-1 text-sm text-white file:bg-blue-600 file:text-white file:px-4 file:py-1 file:rounded file:border-0"
            />
            {previewUrl && (
              <div className="mt-3 relative">
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="rounded shadow max-h-40 object-cover"
                />
                <button
                  type="button"
                  onClick={removeImage}
                  className="absolute top-1 right-1 bg-black/70 text-white text-xs px-2 py-1 rounded"
                >
                  Remove
                </button>
              </div>
            )}
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2 bg-gray-400 text-black rounded-lg hover:bg-gray-500 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className={`px-4 py-2 rounded-lg transition ${
                isSubmitting
                  ? 'bg-blue-400 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700'
              } text-white`}
            >
              {isSubmitting
                ? initialData
                  ? 'Updating...'
                  : 'Creating...'
                : initialData
                ? 'Update Blog'
                : 'Create Blog'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BlogModal;
