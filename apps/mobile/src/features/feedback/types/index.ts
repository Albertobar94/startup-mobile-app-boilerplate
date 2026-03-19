export interface FeedbackInput {
  type: "bug" | "feature" | "general";
  message: string;
  contactEmail?: string;
}
