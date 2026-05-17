import prisma from "@/lib/prisma";
import sharp from "sharp";
import { createUploadthing, type FileRouter } from "uploadthing/next";
import { z } from "zod";

const f = createUploadthing();

export const ourFileRouter = {
  imageUploader: f({
    image: {
      maxFileSize: "4MB",
    },
  })
    .input(z.object({ configId: z.string().optional() }))
    .middleware(async ({ input }) => {
      return { input };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      console.log("Upload complete callback triggered");
      const { configId } = metadata.input;

      console.log("Fetching image from URL...", file.ufsUrl);
      const res = await fetch(file.ufsUrl);
      console.log("Fetched image, reading buffer...");
      const buffer = await res.arrayBuffer();

      const imgMetadata = await sharp(buffer).metadata();
      console.log("Parsing image metadata with Sharp...");
      const { width, height } = imgMetadata;
      console.log("Image metadata:", imgMetadata);

      if (!configId) {
        const configuration = await prisma.configuration.create({
          data: {
            imageUrl: file.ufsUrl,
            height: height || 500,
            width: width || 500,
          },
        });

        return { configId: configuration.id };
      } else {
        const updatedConfiguration = await prisma.configuration.update({
          where: {
            id: configId,
          },
          data: {
            croppedImageUrl: file.ufsUrl,
          },
        });

        return { configId: updatedConfiguration.id };
      }
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
