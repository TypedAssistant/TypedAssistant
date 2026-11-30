import type { HassService } from "home-assistant-js-websocket"

type ServiceField = Partial<HassService["fields"][string]> & {
  selector?: {
    [name: string]: unknown
    entity?: { domain: string }
    object?: unknown
    select?: { options?: { value: string }[] | string[] }
  }
  required?: boolean
}

export interface ServiceFields {
  [name: string]: ServiceField | { fields: ServiceFields; collapsed?: boolean }
}

export function flattenServiceFields(
  fields: ServiceFields,
): Record<string, ServiceField> {
  const entries: [string, ServiceField][] = []
  for (const [name, field] of Object.entries(fields)) {
    if ("fields" in field) {
      entries.push(...Object.entries(flattenServiceFields(field.fields)))
    } else {
      entries.push([name, field])
    }
  }
  return Object.fromEntries(entries)
}
