import { Schema, model, models, type Document } from "mongoose";

export interface IAdminUser extends Document {
  email: string;
  passwordHash: string;
  name?: string;
}

const AdminUserSchema = new Schema<IAdminUser>(
  {
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    name: { type: String },
  },
  { timestamps: true }
);

export default models.AdminUser || model<IAdminUser>("AdminUser", AdminUserSchema);
