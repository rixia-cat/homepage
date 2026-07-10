import "server-only";
import { type ContentfulClientApi, createClient } from "contentful";

function requiredEnvironmentVariables(isPreview: boolean) {
  return ["CONTENTFUL_SPACE_ID", isPreview ? "CONTENTFUL_PREVIEW_TOKEN" : "CONTENTFUL_DELIVERY_TOKEN"];
}

export function createContentfulClient(): ContentfulClientApi<undefined> {
  const isPreview = process.env.CONTENTFUL_IS_PREVIEW === "true" || process.env.CONTENTFUL_IS_PREVMODE === "true";
  const missingVariables = requiredEnvironmentVariables(isPreview).filter((name) => !process.env[name]);

  if (missingVariables.length > 0) {
    throw new Error(`Missing required Contentful environment variables: ${missingVariables.join(", ")}`);
  }

  return createClient({
    space: process.env.CONTENTFUL_SPACE_ID as string,
    accessToken: (isPreview ? process.env.CONTENTFUL_PREVIEW_TOKEN : process.env.CONTENTFUL_DELIVERY_TOKEN) as string,
    host: isPreview ? "preview.contentful.com" : "cdn.contentful.com",
  });
}
