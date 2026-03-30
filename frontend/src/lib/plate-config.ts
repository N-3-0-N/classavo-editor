import { withProps } from "@udecode/cn";
import {
  BoldPlugin,
  ItalicPlugin,
  UnderlinePlugin,
} from "@udecode/plate-basic-marks/react";
import { BlockquotePlugin } from "@udecode/plate-block-quote/react";
import { HeadingPlugin } from "@udecode/plate-heading/react";
import { PlateElement, PlateLeaf } from "@udecode/plate/react";
import { MCQPlugin } from "@/components/editor/plugins/mcq-plugin";
import { QuestionElement } from "@/components/editor/elements/QuestionElement";

/** All plugins used in both editor and reader */
export const editorPlugins = [
  HeadingPlugin,
  BlockquotePlugin,
  BoldPlugin,
  ItalicPlugin,
  UnderlinePlugin,
  MCQPlugin,
];

/** Component map — maps node type → React component */
export const editorComponents = {
  h1: withProps(PlateElement, {
    as: "h1",
    className: "text-3xl font-bold mb-4 mt-6 text-gray-900",
  }),
  h2: withProps(PlateElement, {
    as: "h2",
    className: "text-2xl font-semibold mb-3 mt-5 text-gray-900",
  }),
  h3: withProps(PlateElement, {
    as: "h3",
    className: "text-xl font-semibold mb-3 mt-4 text-gray-800",
  }),
  p: withProps(PlateElement, {
    as: "p",
    className: "mb-3 leading-relaxed text-gray-700",
  }),
  blockquote: withProps(PlateElement, {
    as: "blockquote",
    className: "border-l-4 border-blue-300 pl-4 italic text-gray-600 my-4",
  }),
  bold: withProps(PlateLeaf, { as: "strong" }),
  italic: withProps(PlateLeaf, { as: "em" }),
  underline: withProps(PlateLeaf, { as: "u" }),
  mcq: QuestionElement, 
};