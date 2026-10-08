import { createRouteHandler } from "uploadthing/next"
import { ourFileRouter } from "./core"
import { getUploadThingToken } from "@/lib/uploadthing-token"

const token = getUploadThingToken()

// Export routes for Next App Router. The token is built at runtime so both the
// new UPLOADTHING_TOKEN and the legacy secret + app id keep working.
export const { GET, POST } = createRouteHandler({
  router: ourFileRouter,
  ...(token ? { config: { token } } : {}),
})
