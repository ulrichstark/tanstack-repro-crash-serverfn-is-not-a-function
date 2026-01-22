import { createServerFn } from "@tanstack/react-start";
import { getCookies } from "@tanstack/react-start/server";
import { zodTextFormat } from "openai/helpers/zod.mjs";

export const analyzeDocumentServerFn = createServerFn().handler(() => {
    getCookies();
    zodTextFormat;
});
