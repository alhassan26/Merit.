/**
 * UploadThing v7 expects a single `UPLOADTHING_TOKEN` environment variable that
 * is a base64 encoded JSON object: { apiKey, appId, regions }.
 *
 * The legacy v6 credentials (`UPLOADTHING_SECRET` + `UPLOADTHING_APP_ID`) are
 * kept for convenience: if no valid token is supplied we build one from them so
 * uploads keep working without hunting down the new dashboard token.
 */
const DEFAULT_REGION = "sea1"

function isValidToken(value?: string | null): value is string {
  if (!value) return false
  try {
    const parsed = JSON.parse(Buffer.from(value, "base64").toString("utf8"))
    return (
      parsed &&
      typeof parsed.apiKey === "string" &&
      parsed.apiKey.startsWith("sk_") &&
      typeof parsed.appId === "string" &&
      Array.isArray(parsed.regions) &&
      parsed.regions.length > 0
    )
  } catch {
    return false
  }
}

export function getUploadThingToken(): string | undefined {
  // 1) Prefer a real token from the UploadThing dashboard if one is configured.
  if (isValidToken(process.env.UPLOADTHING_TOKEN)) {
    return process.env.UPLOADTHING_TOKEN
  }

  // 2) Otherwise derive it from the secret + app id (v6 style credentials).
  const apiKey = process.env.UPLOADTHING_SECRET || process.env.UPLOADTHING_API_KEY
  const appId = process.env.UPLOADTHING_APP_ID
  if (!apiKey || !appId) return undefined

  const regions = (process.env.UPLOADTHING_REGION || DEFAULT_REGION)
    .split(",")
    .map((region) => region.trim())
    .filter(Boolean)

  return Buffer.from(
    JSON.stringify({
      apiKey,
      appId,
      regions: regions.length ? regions : [DEFAULT_REGION],
    }),
  ).toString("base64")
}
