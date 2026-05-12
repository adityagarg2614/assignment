import mongoose, { Schema, model, models } from "mongoose";

const TemplateSchema = new Schema({
  title: { type: String, required: true },
  category: { 
    type: String, 
    required: true, 
    enum: ["shayari", "joke", "birthday", "festival", "updesh", "anniversary"] 
  },
  backgroundURL: { type: String, required: true },
  isPremium: { type: Boolean, default: false },
  isTrending: { type: Boolean, default: false },
  overlayConfig: {
    namePosition: {
      x: { type: Number, default: 0 },
      y: { type: Number, default: 0 }
    },
    avatarPosition: {
      x: { type: Number, default: 0 },
      y: { type: Number, default: 0 }
    },
    avatarSize: { type: Number, default: 200 },
    fontFamily: { type: String, default: "Inter, sans-serif" },
    fontSize: { type: Number, default: 40 },
    fontColor: { type: String, default: "#FFFFFF" }
  }
});

const Template = models.Template || model("Template", TemplateSchema);
export default Template;
