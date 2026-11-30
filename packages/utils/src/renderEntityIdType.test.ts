import { describe, expect, it } from "vitest"
import { renderEntityIdType } from "./renderEntityIdType"

describe("renderEntityIdType", () => {
  it("generates a valid empty union", () => {
    expect(renderEntityIdType([])).toBe("export type GeneratedEntityId = never\n")
  })

  it("emits sorted, unique string literals", () => {
    expect(renderEntityIdType(["switch.z", "light.a", "switch.z"])).toBe(
      'export type GeneratedEntityId =\n  | "light.a"\n  | "switch.z"\n',
    )
  })
})
