import { z } from "zod";

export const badlyDesignedSaveTool = {
  name: "save",
  inputSchema: z.object({
    data: z.unknown(),
  }),
};
