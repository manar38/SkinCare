/**
 * Storage Service — re-exports from Cloudinary service.
 * Firebase Storage requires Blaze (paid) plan, so we use Cloudinary (free: 25GB).
 */
export {
  uploadProductImage,
  deleteProductImage,
  standardizeProductImage,
  getCloudinaryUrl,
  getResponsiveImageProps,
} from "./cloudinaryService";
