const Blog = require("../models/Blog");
const cloudinary = require("../config/cloudinary");

// CREATE blog (Admin only)
exports.createBlog = async (req, res) => {
    try {
        const { title, content, excerpt, author, category, date } = req.body;

        if (!title || !content) {
            return res.status(400).json({ message: "Title and Content are required" });
        }

        let imageData = {};
        if (req.file) {
            imageData = {
                url: req.file.path,
                public_id: req.file.filename,
            };
        }

        const blog = await Blog.create({
            title,
            content,
            excerpt,
            author,
            category,
            image: imageData,
            date: date || Date.now(), // Use provided date or default to now
            createdBy: req.admin.id,
        });

        res.status(201).json({
            success: true,
            message: "Blog created successfully",
            data: blog,
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error", error: err.message });
    }
};

// GET all blogs (Public)
exports.getBlogs = async (req, res) => {
    try {
        const blogs = await Blog.find().populate("createdBy", "username email").sort({ createdAt: -1 });
        res.status(200).json({ success: true, count: blogs.length, data: blogs });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};

// GET single blog
exports.getBlogById = async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id).populate("createdBy", "username email");
        if (!blog) {
            return res.status(404).json({ message: "Blog not found" });
        }
        res.status(200).json({ success: true, data: blog });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};

// UPDATE blog (Admin only)
exports.updateBlog = async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);
        if (!blog) {
            return res.status(404).json({ message: "Blog not found" });
        }

        const { title, content, excerpt, author, category, date } = req.body;

        // If new image uploaded
        if (req.file) {
            // delete old image
            if (blog.image?.public_id) {
                await cloudinary.uploader.destroy(blog.image.public_id);
            }

            blog.image = {
                url: req.file.path,
                public_id: req.file.filename,
            };
        }

        blog.title = title || blog.title;
        blog.content = content || blog.content;
        blog.excerpt = excerpt || blog.excerpt;
        blog.author = author || blog.author;
        blog.category = category || blog.category;
        blog.date = date || blog.date;

        await blog.save();

        res.status(200).json({
            success: true,
            message: "Blog updated successfully",
            data: blog,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};

// DELETE blog (Admin only)
exports.deleteBlog = async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);

        if (!blog) {
            return res.status(404).json({ message: "Blog not found" });
        }

        if (blog.image?.public_id) {
            await cloudinary.uploader.destroy(blog.image.public_id);
        }

        await Blog.findByIdAndDelete(req.params.id);

        res.status(200).json({ success: true, message: "Blog deleted successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};