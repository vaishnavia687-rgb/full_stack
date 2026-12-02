
const cloudinary = require('../config/cloudinary');

const uploadCloudinary = async (req, res, next) => {
    try {
        // Check whether file is received
        if (!req.file) {
            return res.status(400).json({
                msg: "Please select file"
            });
        }

        console.log("File received:", req.file.originalname);

        // Upload image to Cloudinary
        const result = await new Promise((resolve, reject) => {

            const stream = cloudinary.uploader.upload_stream(
                {
                    folder: "task-management"
                },
                (error, result) => {

                    if (error) {
                        console.log("Cloudinary error:", error);
                        return reject(error);
                    }

                    console.log("Cloudinary URL:", result.secure_url);
                    console.log("Public ID:", result.public_id);

                    resolve(result);
                }
            );

            stream.end(req.file.buffer);
        });

        // Send response
        res.status(200).json({
            success: true,
            msg: "File uploaded successfully",
            imageUrl: result.secure_url,
            publicId: result.public_id
        });

    } catch (error) {
        console.log("Upload failed:", error.message);
        next(error);
    }
};

module.exports = { uploadCloudinary };
