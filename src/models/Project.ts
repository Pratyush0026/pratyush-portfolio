import { Schema, model, models, type Document } from "mongoose";

export interface IProject extends Document {
  title: string;
  slug: string;
  shortDescription: string;
  description?: string;
  problem?: string;
  solution?: string;
  challenges?: string;
  results?: string;
  learnings?: string;
  technologies: string[];
  category: string;
  githubUrl?: string;
  liveUrl?: string;
  coverImage?: string;
  gallery: string[];
  videoUrl?: string;
  role?: string;
  teamSize?: string;
  date?: string;
  status: "completed" | "in-progress" | "archived";
  featured: boolean;
  displayOrder: number;
  published: boolean;
}

const ProjectSchema = new Schema<IProject>(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    shortDescription: { type: String, required: true },
    description: { type: String },
    problem: { type: String },
    solution: { type: String },
    challenges: { type: String },
    results: { type: String },
    learnings: { type: String },
    technologies: [{ type: String }],
    category: { type: String, default: "Full Stack" },
    githubUrl: { type: String },
    liveUrl: { type: String },
    coverImage: { type: String },
    gallery: [{ type: String }],
    videoUrl: { type: String },
    role: { type: String },
    teamSize: { type: String },
    date: { type: String },
    status: {
      type: String,
      enum: ["completed", "in-progress", "archived"],
      default: "completed",
    },
    featured: { type: Boolean, default: false },
    displayOrder: { type: Number, default: 0 },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default models.Project || model<IProject>("Project", ProjectSchema);
