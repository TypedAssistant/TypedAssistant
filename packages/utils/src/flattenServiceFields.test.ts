import { expect, it } from "vitest"
import { flattenServiceFields } from "./flattenServiceFields"

it("exposes grouped service fields alongside direct fields and preserves their metadata", () => {
  const rgb = { example: "[255, 100, 100]", selector: { color_rgb: null } }
  const rgbw = { example: "[255, 100, 100, 50]", selector: { object: null } }
  const entity = { required: true, selector: { entity: { domain: "light" } } }
  expect(
    flattenServiceFields({
      rgb_color: rgb,
      additional_fields: {
        collapsed: true,
        fields: {
          rgbw_color: rgbw,
          target_options: { fields: { entity_id: entity } },
        },
      },
      empty_section: { fields: {} },
    }),
  ).toEqual({ rgb_color: rgb, rgbw_color: rgbw, entity_id: entity })
})
