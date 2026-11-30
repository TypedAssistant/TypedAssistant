export function renderEntityIdType(entityIds: string[]): string {
  const ids = [...new Set(entityIds)].sort()
  const members = ids.map((id) => `  | ${JSON.stringify(id)}`)
  return members.length
    ? `export type GeneratedEntityId =\n${members.join("\n")}\n`
    : "export type GeneratedEntityId = never\n"
}
