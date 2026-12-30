export function getAddresses(addresses: string) {
  if (!addresses) return [];
  return addresses.split(",").map((a: string) => a.trim())
}
