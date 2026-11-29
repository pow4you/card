import type { Config } from 'tailwindcss'

// @nuxtjs/tailwindcss merges this with its own defaults (content paths etc.)
export default <Partial<Config>>{
  future: {
    // hover: variants only apply on devices with a real pointer. On touch screens a tap
    // counts as hover and stays stuck until you tap elsewhere.
    hoverOnlyWhenSupported: true,
  },
}
