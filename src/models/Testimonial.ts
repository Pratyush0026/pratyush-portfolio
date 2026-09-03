import { Schema, model, models, type Document } from "mongoose";

export interface ITestimonial extends Document {
  name: string;
  role?: string;
  company?: string;
  quote: string;
  avatar?: string;
  url?: string;
  displayOrder: number;
  published: boolean;
}

const TestimonialSchema = new Schema<ITestimonial>(
  {
    name: { type: String, required: true },
    role: { type: String },
    company: { type: String },
    quote: { type: String, required: true },
    avatar: { type: String },
    url: { type: String },
    displayOrder: { type: Number, default: 0 },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default models.Testimonial || model<ITestimonial>("Testimonial", TestimonialSchema);
