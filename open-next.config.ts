import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// This site has no ISR / revalidateTag / revalidatePath usage: prerendered
// pages are shipped with the build, so a read-only static-assets cache is
// enough and no R2 / D1 / Durable Object setup is required.
// If ISR or on-demand revalidation is added later, switch to the R2
// incremental cache + DO queue (+ D1 tag cache) described at
// https://opennext.js.org/cloudflare/caching
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
