"use client";

import * as React from "react";
import { PlateContent } from "platejs/react";
import { cn } from "@/lib/utils";

export const EditorContainer = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("relative w-full cursor-text overflow-y-auto", className)}
    {...props}
  />
));
EditorContainer.displayName = "EditorContainer";

export const Editor = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<typeof PlateContent>
>(({ className, ...props }, ref) => (
  <PlateContent
    ref={ref}
    className={cn(
      "min-h-[500px] w-full bg-white px-8 py-6 text-base text-gray-900 outline-none",
      "whitespace-pre-wrap break-words", 
      className
    )}
    disableDefaultStyles
    {...props}
  />
));
Editor.displayName = "Editor";