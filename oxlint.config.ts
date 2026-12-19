import { bunRules, bunTestRules, library } from "@stll/oxlint-config";
import {
  portableSafetyPluginSpecifiers,
  portableSafetyRules,
} from "@stll/oxlint-plugin";

export default library({
  jsPlugins: portableSafetyPluginSpecifiers,
  rules: { ...bunRules, ...portableSafetyRules },
  overrides: [
    {
      files: ["**/*.{test,spec}.{ts,tsx,js,jsx,mts,cts,mjs,cjs}"],
      rules: { ...bunTestRules, ...portableSafetyRules },
    },
  ],
});
