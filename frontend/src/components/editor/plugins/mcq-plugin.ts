import { createPlatePlugin } from "platejs/react";  // ← /react here
import { QuestionElement } from "@/components/editor/elements/QuestionElement";

export const MCQPlugin = createPlatePlugin({
  key: "mcq",
  node: {
    isElement: true,
    isVoid: true,
  },
}).withComponent(QuestionElement);