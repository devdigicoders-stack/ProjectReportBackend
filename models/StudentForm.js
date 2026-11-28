import mongoose from 'mongoose';

const StudentFormSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    projectId: { type: String },
    personalDetails: {
      name: { type: String },
      enrollmentNumber: { type: String },
      email: { type: String },
      phone: { type: String },
      certificateNumber: { type: String },
      certificateImage: { url: { type: String }, public_id: { type: String } },
    },
    collegeInfo: {
      collegeName: { type: String },
      collegeLogo: { url: { type: String }, public_id: { type: String } },
      TeacherName: { type: String },
      course: { type: String },
      branch: { type: String },
      session: { type: String },
    },
    projectDetails: {
      projectName: { type: String },
      projectTitle: { type: String },
      TrainingType: { type: String },
      TeamName: { type: String },
      StartDate: { type: String },
      EndDate: { type: String },
      backendTechnology: { type: String },
      frontendTechnology: { type: String },
      database: { type: String },
      duration: { type: String },
    },
    projectAssets: {
      projectCode: [{ type: String }],
      uiScreenshots: [{ url: { type: String }, public_id: { type: String } }],
      dfdDiagram: { url: { type: String }, public_id: { type: String } },
      erDiagram: { url: { type: String }, public_id: { type: String } },
    },
    currentStep: { type: Number, default: 1 },
    isPrint: { type: Number, default: 0 },
    pdfSendStudent: { type: Boolean, default: false },
    isRefunded: { type: Boolean, default: false },
    status: { 
      type: String, 
      enum: [
        "draft", 
        "new", 
        "accept", 
        "reject", 
        "requestForPrint", 
        "isSendToPrint", 
        "printed", 
        "isSendToStudent",
        "refunded",
        "refundedWithoutPrint",
        "refundedWithPrint"
      ], 
      default: "draft" 
    },
    refundDetails: {
      refundType: { 
        type: String, 
        enum: ["without_print", "with_print", "refundedWithoutPrint", "refundedWithPrint"] 
      },
      refundBy: { type: String }, // kisne payment kiya
      paymentMethod: { type: String }, // kiske through hua (UPI, Cash, Google Pay, PhonePe etc)
      amount: { type: Number, default: 250 },
      refundDate: { type: Date, default: Date.now },
      remark: { type: String }
    },
    submittedAt: { type: Date },
    paymentDetails: {
      transactionId: { type: String },
      amount: { type: Number },
      status: { type: String },
      paidAt: { type: Date }
    },
  },
  { 
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

// Add indexes for better query performance
StudentFormSchema.index({ userId: 1 });
StudentFormSchema.index({ status: 1 });
StudentFormSchema.index({ projectId: 1 });
StudentFormSchema.index({ 'personalDetails.email': 1 });
StudentFormSchema.index({ 'collegeInfo.collegeName': 1 });
StudentFormSchema.index({ createdAt: -1 });

const StudentForm = mongoose.model('StudentForm', StudentFormSchema);

export default StudentForm;