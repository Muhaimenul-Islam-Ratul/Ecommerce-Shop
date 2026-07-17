import { Schema, model, Document } from 'mongoose';

export interface IUser extends Document {
  firebaseUid: string;
  email: string;
  name: string;
  role: 'customer' | 'admin';
  shippingAddress?: {
    street?: string;
    city?: string;
    postalCode?: string;
    country?: string;
    phone?: string;
  };
  createdAt: Date;
}

const UserSchema = new Schema<IUser>({
  firebaseUid: { type: String, required: true, unique: true, index: true },
  email: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  role: { type: String, enum: ['customer', 'admin'], default: 'customer' },
  shippingAddress: {
    street: String,
    city: String,
    postalCode: String,
    country: String,
    phone: String,
  },
  createdAt: { type: Date, default: Date.now },
});

export default model<IUser>('User', UserSchema);
