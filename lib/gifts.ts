const giftlyOrigin = "https://www.giftly.site";

export function giftPath(id: string) {
  return `/gifts/${id}`;
}

export function giftUrl(id: string) {
  return `${giftlyOrigin}${giftPath(id)}`;
}

export function httpsUrl(value: string | null) {
  if (!value || !/^https:\/\//i.test(value) || /\s/.test(value)) return null;
  try {
    return new URL(value);
  } catch {
    return null;
  }
}

export function giftImageUrl(value: string | null) {
  const firstImage = value?.trim().split(/\s+/)[0] ?? null;
  return httpsUrl(firstImage) ? firstImage : null;
}
