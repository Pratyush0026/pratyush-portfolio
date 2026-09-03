import { Schema, model, models, type Document } from "mongoose";

export interface ISkill extends Document {
  name: string;
  category: string;
  icon?: string;
  yearsOfExperience?: number;
  featured: boolean;
  displayOrder: number;
}

const SkillSchema = new Schema<ISkill>(
  {
    name: { type: String, required: true },
    category: { type: String, required: true },
    icon: { type: String },
    yearsOfExperience: { type: Number },
    featured: { type: Boolean, default: false },
    displayOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default models.Skill || model<ISkill>("Skill", SkillSchema);
