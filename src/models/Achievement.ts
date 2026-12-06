import { Schema, model, models, type Document } from "mongoose";

export type AchievementKind = "award" | "letter";

export interface IAchievement extends Document {
  kind: AchievementKind;
  title: string;
  organization: string;
  date?: string;
  description?: string;
  url?: string;
  image?: string;
  displayOrder: number;
}

const AchievementSchema = new Schema<IAchievement>(
  {
    kind: { type: String, enum: ["award", "letter"], default: "award" },
    title: { type: String, required: true },
    organization: { type: String, required: true },
    date: { type: String },
    description: { type: String },
    url: { type: String },
    image: { type: String },
    displayOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default models.Achievement || model<IAchievement>("Achievement", AchievementSchema);
