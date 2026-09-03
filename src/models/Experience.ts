import { Schema, model, models, type Document } from "mongoose";

export interface IExperience extends Document {
  company: string;
  role: string;
  location?: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description?: string;
  achievements: string[];
  technologies: string[];
  logo?: string;
  url?: string;
  displayOrder: number;
  featured: boolean;
}

const ExperienceSchema = new Schema<IExperience>(
  {
    company: { type: String, required: true },
    role: { type: String, required: true },
    location: { type: String },
    startDate: { type: String, required: true },
    endDate: { type: String },
    current: { type: Boolean, default: false },
    description: { type: String },
    achievements: [{ type: String }],
    technologies: [{ type: String }],
    logo: { type: String },
    url: { type: String },
    displayOrder: { type: Number, default: 0 },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default models.Experience || model<IExperience>("Experience", ExperienceSchema);
