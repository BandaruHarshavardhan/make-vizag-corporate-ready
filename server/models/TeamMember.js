import mongoose from "mongoose";

const ContributionSchema = new mongoose.Schema(
  {
    type: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true }
  },
  { _id: false }
);

const TeamMemberSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    isHead: { type: Boolean, default: false },
    name: { type: String, required: true },
    designation: { type: String, required: true },
    affiliation: { type: String, default: "" },
    tagline: { type: String, default: "" },
    shortIntro: { type: String, default: "" },
    photo: { type: String, default: "" },
    vision: { type: String, default: "" },
    aboutMe: [{ type: String }],
    roleAtMvcr: {
      summary: { type: String, default: "" },
      responsibilities: [{ type: String }]
    },
    skills: [{ type: String }],
    contributions: [ContributionSchema],
    socials: {
      linkedin: { type: String, default: "" },
      github: { type: String, default: "" },
      instagram: { type: String, default: "" },
      email: { type: String, default: "" }
    }
  },
  { timestamps: true }
);

export default mongoose.model("TeamMember", TeamMemberSchema);
