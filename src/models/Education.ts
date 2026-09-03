import { Schema, model, models, type Document } from "mongoose";

export interface IEducation extends Document {
  institution: string;
  degree: string;
  field?: string;
  location?: string;
  startDate: string;
  endDate?: string;
  grade?: string;
  description?: string;
  displayOrder: number;
}

const EducationSchema = new Schema<IEducation>(
  {
    institution: { type: String, required: true },
    degree: { type: String, required: true },
    field: { type: String },
    location: { type: String },
    startDate: { type: String, required: true },
    endDate: { type: String },
    grade: { type: String },
    description: { type: String },
    displayOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default models.Education || model<IEducation>("Education", EducationSchema);
