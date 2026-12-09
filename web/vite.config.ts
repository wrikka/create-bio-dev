import { defineBioDevConfig } from "../src/vite";

// The whole site setup lives in the preset — src/vite.ts owns plugins,
// theme, shortcuts, and hydration fixes. Routes live in src/routes/.
export default defineBioDevConfig();
