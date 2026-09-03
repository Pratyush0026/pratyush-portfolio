import { Schema, model, models, type Document } from "mongoose";

export interface IProfile extends Document {
  name: string;
  headline: string;
  positioningStatement: string;
  bio: string;
  journey: string;
  currentFocus: string;
  philosophy: string;
  location: string;
  email: string;
  phone?: string;
  profileImage?: string;
  resumeUrl?: string;
  availability: "open" | "selective" | "closed";
  availabilityMessage: string;
  yearsOfExperience?: number;
  metrics: { label: string; value: string }[];
  updatedAt: Date;
}

const ProfileSchema = new Schema<IProfile>(
  {
    name: { type: String, required: true },
    headline: { type: String, required: true },
    positioningStatement: { type: String, default: "" },
    bio: { type: String, default: "" },
    journey: { type: String, default: "" },
    currentFocus: { type: String, default: "" },
    philosophy: { type: String, default: "" },
    location: { type: String, default: "" },
    email: { type: String, required: true },
    phone: { type: String },
    profileImage: { type: String },
    resumeUrl: { type: String },
    availability: {
      type: String,
      enum: ["open", "selective", "closed"],
      default: "open",
    },
    availabilityMessage: { type: String, default: "Available for opportunities" },
    yearsOfExperience: { type: Number },
    metrics: [
      {
        label: { type: String, required: true },
        value: { type: String, required: true },
      },
    ],
  },
  { timestamps: true }
);

export default models.Profile || model<IProfile>("Profile", ProfileSchema);
