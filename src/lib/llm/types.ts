import type { GenerateInput, GeneratedEmail } from "@/lib/types";

export interface EmailGenerator {
  readonly provider: string;
  generate(input: GenerateInput): Promise<GeneratedEmail>;
}
