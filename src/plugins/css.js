import { Buffer } from "node:buffer";
import path from "node:path";
import { transform } from "lightningcss";

export const CSSConfig = (config) => {
  config.addTemplateFormats("css");
  config.addExtension("css", {
    outputFileExtension: "css",
    compileOptions: {
      permalink: (contents, inputPath) => "./style.css"
    },
    compile: async (_inputContent, inputPath) => {
      const parsed = path.parse(inputPath);
      if (parsed.name.startsWith("_")) {
        return;
      }
      return async () => {
        const { code } = transform({
          filename: "style.css",
          code: Buffer.from(_inputContent),
          minify: true
        });
        return code;
      };
    }
  });
};
