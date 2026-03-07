const Service = require("../models/Service");
const cloudinary = require("../config/cloudinary");

/**
 * Create Service
 */
exports.createService = async (req, res) => {
  try {
    console.log("Create Service Request Body:", req.body);
    console.log("Create Service File:", req.file);

    const { title, description, icon, benefits } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    let imageData = {};
    if (req.file) {
      imageData = {
        url: req.file.path,
        public_id: req.file.filename,
      };
    }

    let parsedBenefits = [];
    if (benefits) {
      try {
        parsedBenefits = JSON.parse(benefits);
      } catch (err) {
        console.error("Error parsing benefits:", err);
        parsedBenefits = []; // Fallback to empty array
      }
    }

    const service = await Service.create({
      title,
      description,
      icon,
      image: imageData,
      benefits: parsedBenefits,
    });

    res.status(201).json({
      success: true,
      message: "Service created successfully",
      data: service,
    });
  } catch (error) {
    console.error("Create service error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

/**
 * Get All Services
 */
exports.getServices = async (req, res) => {
  try {
    const services = await Service.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: services.length,
      data: services,
    });
  } catch (error) {
    console.error("Get services error:", error);
    res.status(500).json({ message: "Server error" });
  }
};


// Get single service
exports.getServiceById = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    res.status(200).json({ service });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


/**
 * Update Service
 */
exports.updateService = async (req, res) => {
  try {
    console.log("Update Service Request Body:", req.body);
    console.log("Update Service File:", req.file);

    const { id } = req.params;
    const { title, description, icon, benefits } = req.body;

    const service = await Service.findById(id);
    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    // If new image uploaded
    if (req.file) {
      // delete old image from cloudinary
      if (service.image?.public_id) {
        await cloudinary.uploader.destroy(service.image.public_id);
      }
      service.image = {
        url: req.file.path,
        public_id: req.file.filename,
      };
    }

    service.title = title || service.title;
    service.description = description || service.description;
    service.icon = icon || service.icon;

    if (benefits) {
      try {
        service.benefits = JSON.parse(benefits);
      } catch (err) {
        console.error("Error parsing update benefits:", err);
        // Keep old benefits if parse fails
      }
    }

    const updatedService = await service.save();

    res.status(200).json({
      success: true,
      message: "Service updated successfully",
      data: updatedService,
    });
  } catch (error) {
    console.error("Update service error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

/**
 * Delete Service
 */
exports.deleteService = async (req, res) => {
  try {
    const { id } = req.params;

    const service = await Service.findById(id);
    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    // Delete image from cloudinary if it exists
    if (service.image?.public_id) {
      await cloudinary.uploader.destroy(service.image.public_id);
    }

    await Service.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Service deleted successfully",
    });
  } catch (error) {
    console.error("Delete service error:", error);
    res.status(500).json({ message: "Server error" });
  }
};