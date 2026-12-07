/**
 * Cloudinary Image Standardization, Upload & Responsive Delivery Service
 *
 * Features:
 * 1. Pre-upload Standardization (Canvas Processing):
 *    - Unifies any background (white, off-white, light gray, or beige) into the brand's
 *      warm cream-beige (--beige-50: #FCF8F3).
 *    - Auto-trims uneven crops and border artifacts around the product subject.
 *    - Centers the product on a standardized 1000×1000 (1:1) canvas with 10% padding
 *      (100px safe margin on all sides).
 *    - Encodes as high-quality WebP (with JPEG fallback).
 *
 * 2. On-the-fly Cloudinary Responsive Delivery (srcSet + sizes):
 *    - Serves 320w (Mobile), 480w (Tablet), 720w (Desktop Card), and 1000w (Detail View)
 *      automatically from a single uploaded image using Cloudinary URL transformations.
 */

const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const CLOUDINARY_UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

export const STANDARD_CANVAS_SIZE = 1000;
export const STANDARD_PADDING_RATIO = 0.09; // ~9% padding (820×820 inner box)
export const BRAND_BG_HEX = "#FFFFFF"; // Clean pure white studio background
export const BRAND_BG_RGB = { r: 255, g: 255, b: 255 };
const UPLOAD_QUALITY = 0.90;

/**
 * Checks whether an RGB pixel is part of a light/neutral background
 * (white, off-white, light gray, or light beige) relative to the corner samples.
 */
function getBackgroundAlpha(r, g, b, cornerBg) {
  const distFromCorner = Math.hypot(
    r - cornerBg.r,
    g - cornerBg.g,
    b - cornerBg.b
  );
  const distFromWhite = Math.hypot(r - 255, g - 255, b - 255);
  const distFromBeige = Math.hypot(
    r - BRAND_BG_RGB.r,
    g - BRAND_BG_RGB.g,
    b - BRAND_BG_RGB.b
  );

  const minDist = Math.min(distFromCorner, distFromWhite, distFromBeige);

  // Pure background zone
  if (minDist < 16) return 0;
  // Soft anti-aliased transition edge
  if (minDist < 42) return (minDist - 16) / (42 - 16);
  return 1;
}

/**
 * Standardizes any product image File or Blob in the browser:
 * - Strips uneven borders & unifies white/mixed backgrounds
 * - Auto-crops tightly to the product subject
 * - Centers on a 1000×1000 square #FCF8F3 canvas with 10% padding
 * @param {File|Blob} fileOrBlob
 * @returns {Promise<Blob>}
 */
export const standardizeProductImage = (fileOrBlob) => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    const objectUrl = URL.createObjectURL(fileOrBlob);

    img.onload = () => {
      URL.revokeObjectURL(objectUrl);

      // 1. Draw raw image onto working canvas to inspect pixels
      const workW = Math.min(img.width, 1200);
      const workH = Math.min(img.height, 1200);
      const workCanvas = document.createElement("canvas");
      workCanvas.width = workW;
      workCanvas.height = workH;
      const workCtx = workCanvas.getContext("2d", { willReadFrequently: true });
      workCtx.drawImage(img, 0, 0, workW, workH);

      const imgData = workCtx.getImageData(0, 0, workW, workH);
      const data = imgData.data;

      // 2. Sample corner pixels (ignoring 2px outer frame in case of dark border artifacts)
      const insetX = Math.min(4, Math.floor(workW * 0.02));
      const insetY = Math.min(4, Math.floor(workH * 0.02));
      const samplePoints = [
        [insetX, insetY],
        [workW - 1 - insetX, insetY],
        [insetX, workH - 1 - insetY],
        [workW - 1 - insetX, workH - 1 - insetY],
      ];

      let sumR = 0,
        sumG = 0,
        sumB = 0;
      for (const [sx, sy] of samplePoints) {
        const idx = (sy * workW + sx) * 4;
        sumR += data[idx];
        sumG += data[idx + 1];
        sumB += data[idx + 2];
      }
      const cornerBg = {
        r: Math.round(sumR / samplePoints.length),
        g: Math.round(sumG / samplePoints.length),
        b: Math.round(sumB / samplePoints.length),
      };

      // Check if corners are light background (white/cream/beige/light-gray)
      const cornerBrightness = (cornerBg.r + cornerBg.g + cornerBg.b) / 3;
      const hasRemovableBg = cornerBrightness > 195;

      // 3. Find true product bounding box preserving all wands, brushes, and multi-piece items
      let minX = workW,
        minY = workH,
        maxX = 0,
        maxY = 0;

      for (let y = 0; y < workH; y++) {
        for (let x = 0; x < workW; x++) {
          // Ignore only the tiny isolated top-right zoom watermark zone (top 50px, rightmost 50px)
          if (x > workW - 55 && y < 55) continue;

          const i = (y * workW + x) * 4;
          const a = data[i + 3];
          if (a < 30) continue;

          if (hasRemovableBg) {
            const diff =
              Math.abs(data[i] - cornerBg.r) +
              Math.abs(data[i + 1] - cornerBg.g) +
              Math.abs(data[i + 2] - cornerBg.b);
            if (diff > 25) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
            }
          } else {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }

      if (minX >= maxX || minY >= maxY) {
        minX = 0;
        minY = 0;
        maxX = workW - 1;
        maxY = workH - 1;
      }

      const cropW = Math.max(1, maxX - minX + 1);
      const cropH = Math.max(1, maxY - minY + 1);

      // 4. Compose onto standardized 1000×1000 square canvas with clean white background
      const outCanvas = document.createElement("canvas");
      outCanvas.width = STANDARD_CANVAS_SIZE;
      outCanvas.height = STANDARD_CANVAS_SIZE;
      const outCtx = outCanvas.getContext("2d");

      // Fill pure white studio background (#FFFFFF)
      outCtx.fillStyle = BRAND_BG_HEX;
      outCtx.fillRect(0, 0, STANDARD_CANVAS_SIZE, STANDARD_CANVAS_SIZE);

      // Target draw dimensions inside 820×820 safe box (centered with 9% padding)
      const maxInnerSize =
        STANDARD_CANVAS_SIZE * (1 - STANDARD_PADDING_RATIO * 2);
      const scale = Math.min(maxInnerSize / cropW, maxInnerSize / cropH);
      const drawW = Math.round(cropW * scale);
      const drawH = Math.round(cropH * scale);
      const drawX = Math.round((STANDARD_CANVAS_SIZE - drawW) / 2);
      const drawY = Math.round((STANDARD_CANVAS_SIZE - drawH) / 2);

      outCtx.imageSmoothingEnabled = true;
      outCtx.imageSmoothingQuality = "high";
      outCtx.drawImage(
        workCanvas,
        minX,
        minY,
        cropW,
        cropH,
        drawX,
        drawY,
        drawW,
        drawH
      );

      // 5. Encode as WebP (or JPEG fallback)
      const format = outCanvas
        .toDataURL("image/webp")
        .startsWith("data:image/webp")
        ? "image/webp"
        : "image/jpeg";

      outCanvas.toBlob(
        (blob) => {
          if (blob) {
            resolve(blob);
          } else {
            reject(new Error("Image standardization failed"));
          }
        },
        format,
        UPLOAD_QUALITY
      );
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Failed to load image for standardization"));
    };

    img.src = objectUrl;
  });
};

/**
 * Generates an optimized Cloudinary URL with transformations:
 * - 1:1 square aspect ratio with uniform beige padding (c_pad,b_rgb:fcf8f3)
 * - Automatic WebP/AVIF format (f_auto) and smart compression (q_auto)
 * @param {string} url - Original image URL
 * @param {Object} options - { width: number, height: number }
 * @returns {string}
 */
export const getCloudinaryUrl = (url, { width = 720, height = width } = {}) => {
  if (!url || typeof url !== "string") return url;
  if (!url.includes("res.cloudinary.com") || !url.includes("/upload/")) {
    return url;
  }

  // Strip any existing transformation segment if already present
  const [prefix, rest] = url.split("/upload/");
  const cleanRest = rest.replace(/^[a-z]_[^/]+\//i, "");

  // Auto-trim excess white background for mile_photos and canvas images so small products expand to fill the frame
  const isMilePhoto = cleanRest.includes("mile_photos");
  const trimEffect = isMilePhoto ? "e_trim:12," : "";
  const transforms = `${trimEffect}c_pad,w_${width},h_${height},b_rgb:ffffff,f_auto,q_auto:best`;
  return `${prefix}/upload/${transforms}/${cleanRest}`;
};

/**
 * Returns responsive image attributes (`src`, `srcSet`, `sizes`) for `<img />` elements.
 * Automatically scales across Mobile (480w), Tablet (720w), Desktop Card (800w), and Detail (1200w).
 * @param {string} url - Image URL (Cloudinary or local)
 * @param {"card"|"detail"|"thumb"} variant - Display context
 */
export const getResponsiveImageProps = (url, variant = "card") => {
  if (!url || typeof url !== "string") {
    return { src: "/hero.jpg" };
  }

  const sizesMap = {
    thumb: "80px",
    card: "(max-width: 480px) 90vw, (max-width: 768px) 46vw, (max-width: 1024px) 31vw, 320px",
    detail: "(max-width: 768px) 92vw, 520px",
  };

  if (url.includes("res.cloudinary.com") && url.includes("/upload/")) {
    const widths = variant === "thumb" ? [200, 400] : [480, 720, 1000, 1200];
    const defaultWidth =
      variant === "thumb" ? 200 : variant === "detail" ? 1200 : 800;

    return {
      src: getCloudinaryUrl(url, { width: defaultWidth }),
      srcSet: widths
        .map((w) => `${getCloudinaryUrl(url, { width: w })} ${w}w`)
        .join(", "),
      sizes: sizesMap[variant] || sizesMap.card,
    };
  }

  return {
    src: url,
    sizes: sizesMap[variant] || sizesMap.card,
  };
};

/**
 * Uploads an image file to Cloudinary under 'mile-cosmo/products'.
 * Automatically standardizes dimensions (1000×1000), padding, and background before uploading.
 * @param {File|Blob} file - The image file to upload.
 * @param {Function} onProgress - Optional callback receiving progress (0–100).
 * @returns {Promise<string>} - Resolves with the Cloudinary secure URL.
 */
export const uploadProductImage = (file, onProgress) => {
  return new Promise(async (resolve, reject) => {
    if (!file) {
      reject(new Error("No file provided"));
      return;
    }

    if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_UPLOAD_PRESET) {
      reject(
        new Error(
          "Cloudinary not configured. Set VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET in .env"
        )
      );
      return;
    }

    try {
      if (onProgress) onProgress(5);
      const standardizedBlob = await standardizeProductImage(file);
      if (onProgress) onProgress(15);

      const baseName = (file.name || "product").replace(/\.[^.]+$/, "");
      const fileName = `${baseName}.webp`;

      const formData = new FormData();
      formData.append("file", standardizedBlob, fileName);
      formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);
      formData.append("folder", "mile-cosmo/products");

      const url = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`;
      const xhr = new XMLHttpRequest();

      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable && onProgress) {
          const uploadPct = Math.round((event.loaded / event.total) * 85);
          onProgress(15 + uploadPct);
        }
      };

      xhr.onload = () => {
        if (xhr.status === 200) {
          try {
            const data = JSON.parse(xhr.responseText);
            resolve(data.secure_url);
          } catch (e) {
            reject(new Error("Failed to parse Cloudinary response"));
          }
        } else {
          let errorMsg = "Cloudinary upload failed";
          try {
            const errData = JSON.parse(xhr.responseText);
            errorMsg = errData?.error?.message || errorMsg;
          } catch (_) {}
          reject(new Error(errorMsg));
        }
      };

      xhr.onerror = () => reject(new Error("Network error during upload"));
      xhr.open("POST", url);
      xhr.send(formData);
    } catch (err) {
      reject(err);
    }
  });
};

/**
 * Deletes an image from Cloudinary.
 */
export const deleteProductImage = async (url) => {
  if (url && url.includes("cloudinary.com")) {
    console.info("Cloudinary image deletion skipped (manage via dashboard):", url);
  }
};
