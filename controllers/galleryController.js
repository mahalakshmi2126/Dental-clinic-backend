const Gallery = require("../models/Gallery");
const cloudinary = require("../config/cloudinary");

/**
 * CREATE image (Admin only)
 */
exports.createImage = async (req, res) => {
  try {
    const { title, category } = req.body;

    if (!req.file) {
      return res.status(400).json({ success: false, message: "Image is required" });
    }

    const image = await Gallery.create({
      title,
      category,
      image: {
        url: req.file.path,
        public_id: req.file.filename,
      },
      createdBy: req.admin.id,
    });

    res.status(201).json({
      success: true,
      message: "Image uploaded successfully",
      data: image,
    });
  } catch (error) {
    console.error("Create gallery error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

/**
 * GET all images (Public)
 */
exports.getGallery = async (req, res) => {
  try {
    const images = await Gallery.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: images.length,
      data: images,
    });
  } catch (error) {
    console.error("Get gallery error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

/**
 * UPDATE image (Admin only)
 */
exports.updateGallery = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, category } = req.body;

    const image = await Gallery.findById(id);
    if (!image) {
      return res.status(404).json({ success: false, message: "Image not found" });
    }

    if (req.file) {
      if (image.image?.public_id) {
        await cloudinary.uploader.destroy(image.image.public_id);
      }
      image.image = {
        url: req.file.path,
        public_id: req.file.filename,
      };
    }

    image.title = title || image.title;
    image.category = category || image.category;

    await image.save();

    res.status(200).json({
      success: true,
      message: "Gallery image updated successfully",
      data: image,
    });
  } catch (error) {
    console.error("Update gallery error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

/**
 * DELETE image (Admin only)
 */
exports.deleteImage = async (req, res) => {
  try {
    const image = await Gallery.findById(req.params.id);

    if (!image) {
      return res.status(404).json({ success: false, message: "Image not found" });
    }

    if (image.image?.public_id) {
      await cloudinary.uploader.destroy(image.image.public_id);
    }

    await Gallery.findByIdAndDelete(req.params.id);

    res.status(200).json({ success: true, message: "Image deleted successfully" });
  } catch (error) {
    console.error("Delete gallery error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};