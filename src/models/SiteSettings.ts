import { Schema, model, models, type Document } from "mongoose";

export interface ISiteSection {
  key: string;
  title: string;
  subtitle?: string;
  enabled: boolean;
  displayOrder: number;
}

export interface ISiteSettings extends Document {
  siteTitle: string;
  siteDescription: string;
  accentColor: string;
  defaultTheme: "light" | "dark" | "system";
  contactEmail: string;
  favicon?: string;
  ogImage?: string;
  sections: ISiteSection[];
}

const SiteSettingsSchema = new Schema<ISiteSettings>(
  {
    siteTitle: { type: String, required: true },
    siteDescription: { type: String, default: "" },
    accentColor: { type: String, default: "#C9972F" },
    defaultTheme: { type: String, enum: ["light", "dark", "system"], default: "system" },
    contactEmail: { type: String, required: true },
    favicon: { type: String },
    ogImage: { type: String },
    sections: [
      {
        key: { type: String, required: true },
        title: { type: String, required: true },
        subtitle: { type: String },
        enabled: { type: Boolean, default: true },
        displayOrder: { type: Number, default: 0 },
      },
    ],
  },
  { timestamps: true }
);

export default models.SiteSettings || model<ISiteSettings>("SiteSettings", SiteSettingsSchema);
