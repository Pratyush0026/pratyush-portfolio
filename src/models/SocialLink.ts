import { Schema, model, models, type Document } from "mongoose";

export interface ISocialLink extends Document {
  platform: string;
  label: string;
  url: string;
  icon?: string;
  displayOrder: number;
  enabled: boolean;
}

const SocialLinkSchema = new Schema<ISocialLink>(
  {
    platform: { type: String, required: true },
    label: { type: String, required: true },
    url: { type: String, default: "" },
    icon: { type: String },
    displayOrder: { type: Number, default: 0 },
    enabled: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default models.SocialLink || model<ISocialLink>("SocialLink", SocialLinkSchema);