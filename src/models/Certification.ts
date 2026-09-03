import { Schema, model, models, type Document } from "mongoose";

export interface ICertification extends Document {
  name: string;
  issuer: string;
  date?: string;
  credentialUrl?: string;
  credentialId?: string;
  image?: string;
  displayOrder: number;
}

const CertificationSchema = new Schema<ICertification>(
  {
    name: { type: String, required: true },
    issuer: { type: String, required: true },
    date: { type: String },
    credentialUrl: { type: String },
    credentialId: { type: String },
    image: { type: String },
    displayOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default models.Certification || model<ICertification>("Certification", CertificationSchema);
