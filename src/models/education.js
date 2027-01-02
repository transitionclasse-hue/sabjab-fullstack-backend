import mongoose from "mongoose";

const freeNoteSchema = new mongoose.Schema(
  {
    id: { type: String },
    title: { type: String, required: true },
    meta: { type: String, default: "PDF" },
    chapter: { type: String, default: "" },
    url: { type: String, default: "" },
  },
  { _id: false }
);

const eduCourseSchema = new mongoose.Schema(
  {
    courseId: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, default: "" },
    category: {
      type: String,
      enum: ["boards", "jee", "neet", "foundation"],
      required: true,
      default: "boards",
    },
    categoryLabel: { type: String, default: "" },
    pyqExam: {
      type: String,
      enum: ["class9", "class10", "class11", "class12", "neet", "jee_main", "jee_adv", "jee", "foundation"],
      default: "jee_main",
    },
    mode: { type: String, default: "Live + Recorded" },
    language: { type: String, default: "Hinglish" },
    instructor: { type: String, default: "Sabjab Faculty" },
    rating: { type: Number, default: null },
    outline: [{ _id: false, subject: String, chapters: [String] }],
    showEnrollmentCount: { type: Boolean, default: false },
    lessonText: { type: String, default: "", maxlength: 100000 },
    retiredSeed: Boolean,
    duration: { type: String, default: "12 Months" },
    badge: { type: String, default: "" },
    price: { type: Number, default: 0 },
    originalPrice: { type: Number, default: null },
    discount: { type: String, default: "" },
    currency: { type: String, default: "INR" },
    isFree: { type: Boolean, default: false },
    enrollmentOpen: { type: Boolean, default: true },
    features: [{ type: String }],
    syllabus: [{ type: String }],
    freeNotes: [freeNoteSchema],
    instructorPhone: { type: String, default: "", trim: true },
    instructorEmail: { type: String, default: "", trim: true },
    instructorBio: { type: String, default: "" },
    city: { type: String, default: "", trim: true },
    state: { type: String, default: "", trim: true },
    thumbnailUrl: { type: String, default: "", trim: true },
    source: { type: String, enum: ["official", "teacher"], default: "official" },
    status: {
      type: String,
      enum: ["published", "pending", "draft", "rejected"],
      default: "published",
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

eduCourseSchema.index({ category: 1, isActive: 1, status: 1 });

export const pyqExams = {
  ...Object.fromEntries(Array.from({ length: 12 }, (_, i) => ['class' + (i + 1), 'Class ' + (i + 1)])),
  neet: 'NEET', jee: 'JEE', jee_main: 'JEE Main', jee_adv: 'JEE Advanced', foundation: 'Foundation',
};

// A manager can prepare a board, class, subject or chapter before any PYQs exist.
const pyqPathSchema = new mongoose.Schema({
  _id: String,
  board: { type: String, required: true },
  exam: { type: String, enum: ['', ...Object.keys(pyqExams)], default: '' },
  subject: { type: String, default: '' },
  chapter: { type: String, default: '' },
});
export const EduPyqPath = mongoose.models.EduPyqPath || mongoose.model('EduPyqPath', pyqPathSchema);

const eduQuestionSchema = new mongoose.Schema(
  {
    questionCode: { type: String, required: true, unique: true, trim: true },
    exam: {
      type: String,
      enum: Object.keys(pyqExams),
      required: true,
    },
    examLabel: { type: String, default: "" },
    subject: { type: String, required: true, trim: true },
    chapter: { type: String, default: "General", trim: true },
    topic: { type: String, default: "", trim: true },
    subtopic: { type: String, default: "", trim: true },
    year: { type: String, default: "" },
    marks: { type: Number, default: 4 },
    negativeMarks: { type: Number, default: 1 },
    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      default: "Medium",
    },
    type: {
      type: String,
      enum: ["MCQ", "Subjective", "Numerical"],
      default: "MCQ",
    },
    question: { type: String, required: true },
    options: [{ type: String }],
    correctOptionIndex: { type: Number, default: 0 },
    practiceOnly: { type: Boolean, default: false },
    answer: { type: String, required() { return !this.practiceOnly; } },
    keywords: [{ type: String }],
    hints: [{ type: String }],
    steps: [{ type: String }],
    solutions: {
      board: { type: String, default: "" },
      shortcut: { type: String, default: "" },
      hinglish: { type: String, default: "" },
    },
    ncertRef: { type: String, default: "" },
    ncertEdition: { type: String, default: "" },
    ncertPage: { type: String, default: "" },
    ncertPara: { type: String, default: "" },
    ncertLine: { type: String, default: "" },
    ncertFig: { type: String, default: "" },
    topicParts: [
      new mongoose.Schema(
        {
          partLabel: { type: String, default: "", trim: true },
          topic: { type: String, required: true, trim: true },
          subtopic: { type: String, default: "", trim: true },
          question: { type: String, required: true },
          answer: { type: String, default: "" },
          hints: [{ type: String }],
          steps: [{ type: String }],
          solutions: {
            board: { type: String, default: "" },
            shortcut: { type: String, default: "" },
            hinglish: { type: String, default: "" },
          },
          ncertRef: { type: String, default: "" },
        },
        { _id: false }
      ),
    ],
    slug: { type: String, trim: true, lowercase: true, unique: true, sparse: true },
    board: { type: String, default: "All Boards", trim: true },
    videoExplanationUrl: { type: String, default: "", trim: true, maxlength: 2048 },
    liveTeacherUrl: { type: String, default: "", trim: true, maxlength: 2048 },
    imageUrl: { type: String, default: "", trim: true, required() { return this.practiceOnly && !this.questionCode?.startsWith("pdf-"); } },
    imageAlt: { type: String, default: "", trim: true },
    solutionImageUrl: { type: String, default: "", trim: true },
    solutionImageAlt: { type: String, default: "", trim: true },
    ocrText: { type: String, default: "" },
    seoTitle: { type: String, default: "", trim: true },
    seoDescription: { type: String, default: "", trim: true },
    tags: [{ type: String }],
    sourceDb: {
      type: String,
      enum: ["mongodb", "hostinger_mysql", "doubt_flywheel"],
      default: "mongodb",
    },
    views: { type: Number, default: 0 },
    isPyq: { type: Boolean, default: false },
    paperId: { type: String, default: "" },
    similarCodes: [{ type: String }],
    askedYears: [{ type: String }],
    repeatCount: { type: Number, default: 1 },
    similarMeta: [
      {
        code: { type: String, required: true },
        year: { type: String, default: "" },
        marks: { type: Number, default: 1 },
        score: { type: Number, default: 0 },
        kind: { type: String, enum: ["repeated", "similar"], default: "similar" },
        _id: false,
      },
    ],
    status: {
      type: String,
      enum: ["published", "draft"],
      default: "published",
    },
  },
  { timestamps: true }
);

eduQuestionSchema.index({ exam: 1, subject: 1, chapter: 1, status: 1 });
eduQuestionSchema.index({ isPyq: 1, exam: 1, year: -1 });
eduQuestionSchema.index({ keywords: 1 });
eduQuestionSchema.index({ status: 1, updatedAt: -1 });
eduQuestionSchema.index(
  {
    question: "text",
    ocrText: "text",
    answer: "text",
    chapter: "text",
    subject: "text",
    keywords: "text",
  },
  { name: "edu_question_text_search" }
);

const eduStudyMaterialSchema = new mongoose.Schema(
  {
    materialId: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true },
    category: { type: String, default: "Board Classes" },
    exam: { type: String, default: "all" },
    subject: { type: String, default: "All" },
    chapter: { type: String, default: "" },
    type: { type: String, default: "PDF Notes" },
    itemsCount: { type: String, default: "" },
    summaryText: { type: String, default: "" },
    pdfUrl: { type: String, default: "" },
    isFree: { type: Boolean, default: true },
    tag: { type: String, default: "FREE" },
    downloads: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const eduPaperSchema = new mongoose.Schema(
  {
    paperId: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true },
    exam: {
      type: String,
      enum: ["class9", "class10", "class11", "class12", "neet", "jee_main", "jee_adv", "jee", "foundation"],
      required: true,
    },
    examLabel: { type: String, default: "" },
    subject: { type: String, default: "All Subjects" },
    year: { type: String, default: "2025" },
    questionsCount: { type: Number, default: 30 },
    durationMinutes: { type: Number, default: 180 },
    marks: { type: Number, default: 100 },
    pdfUrl: { type: String, default: "" },
    questionCodes: [{ type: String }],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

eduPaperSchema.index({ exam: 1, year: -1, isActive: 1 });

const eduTestSeriesSchema = new mongoose.Schema(
  {
    seriesId: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true },
    category: { type: String, default: "IIT JEE" },
    exam: { type: String, default: "jee" },
    testsCount: { type: String, default: "15 Full Tests" },
    durationMinutes: { type: Number, default: 60 },
    price: { type: Number, default: 0 },
    originalPrice: { type: Number, default: null },
    discount: { type: String, default: "" },
    isFree: { type: Boolean, default: false },
    enrollmentOpen: { type: Boolean, default: true },
    features: [{ type: String }],
    questionCodes: [{ type: String }],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const attemptAnswerSchema = new mongoose.Schema(
  {
    questionCode: { type: String, required: true },
    selectedIndex: { type: Number, default: -1 },
    correctIndex: { type: Number, default: -1 },
    isCorrect: { type: Boolean, default: false },
    isSkipped: { type: Boolean, default: false },
    isMarked: { type: Boolean, default: false },
    timeSpentSeconds: { type: Number, default: 0 },
    subject: { type: String, default: "" },
    chapter: { type: String, default: "" },
    exam: { type: String, default: "" },
  },
  { _id: false }
);

const eduTestAttemptSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "Customer" },
    guestId: { type: String, default: "" },
    studentName: { type: String, default: "Student" },
    shareCode: { type: String, default: "" },
    testId: { type: String, default: "practice" },
    title: { type: String, default: "Practice Test" },
    exam: { type: String, default: "all" },
    mode: {
      type: String,
      enum: ["cbt", "pyq", "sprint", "mistake_vault", "marks_booster", "shared_test"],
      default: "cbt",
    },
    score: { type: Number, default: 0 },
    maxScore: { type: Number, default: 0 },
    correctCount: { type: Number, default: 0 },
    wrongCount: { type: Number, default: 0 },
    skippedCount: { type: Number, default: 0 },
    accuracy: { type: Number, default: 0 },
    timeSpentSeconds: { type: Number, default: 0 },
    answers: [attemptAnswerSchema],
    weakChapters: [{ type: String }],
  },
  { timestamps: true }
);

eduTestAttemptSchema.index({ userId: 1, createdAt: -1 });
eduTestAttemptSchema.index({ guestId: 1, createdAt: -1 });
eduTestAttemptSchema.index({ shareCode: 1, createdAt: -1 });

const eduMistakeSchema = new mongoose.Schema(
  {
    ownerKey: { type: String, required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "Customer" },
    guestId: { type: String, default: "" },
    questionCode: { type: String, required: true },
    subject: { type: String, default: "" },
    chapter: { type: String, default: "" },
    exam: { type: String, default: "" },
    wrongCount: { type: Number, default: 1 },
    correctStreak: { type: Number, default: 0 },
    stage: { type: Number, default: 0 }, // 0=Day1, 1=Day3, 2=Day7, 3=Mastered
    nextReviewAt: { type: Date, default: () => new Date(Date.now() + 86400000) },
    lastWrongAt: { type: Date, default: Date.now },
    bookmarked: { type: Boolean, default: false },
    note: { type: String, default: "" },
  },
  { timestamps: true }
);

eduMistakeSchema.index({ ownerKey: 1, questionCode: 1 }, { unique: true });
eduMistakeSchema.index({ ownerKey: 1, nextReviewAt: 1 });

const eduDoubtRequestSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "Customer" },
    guestId: { type: String, default: "" },
    studentName: { type: String, default: "Student" },
    contactInfo: { type: String, default: "" },
    exam: { type: String, default: "all" },
    subject: { type: String, default: "All" },
    chapter: { type: String, default: "" },
    questionText: { type: String, required: true },
    imageUrl: { type: String, default: "" },
    ticketId: { type: String, default: "" },
    status: {
      type: String,
      enum: ["open", "answered", "published"],
      default: "open",
    },
    answer: { type: String, default: "" },
    hints: [{ type: String }],
    steps: [{ type: String }],
    publishedQuestionCode: { type: String, default: "" },
  },
  { timestamps: true }
);

eduDoubtRequestSchema.index({ status: 1, createdAt: -1 });

const eduSharedTestSchema = new mongoose.Schema(
  {
    shareCode: { type: String, required: true, unique: true, trim: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "Customer" },
    guestId: { type: String, default: "" },
    teacherName: { type: String, default: "Teacher" },
    instituteName: { type: String, default: "Sabjab Study Group" },
    instituteLogoUrl: { type: String, default: "" },
    title: { type: String, required: true },
    exam: { type: String, default: "jee" },
    subject: { type: String, default: "All" },
    difficulty: { type: String, default: "Medium" },
    durationMinutes: { type: Number, default: 30 },
    totalMarks: { type: Number, default: 40 },
    instructions: { type: String, default: "" },
    questionCodes: [{ type: String }],
    attemptsCount: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const eduParentShareSchema = new mongoose.Schema(
  {
    shareCode: { type: String, required: true, unique: true, trim: true },
    ownerKey: { type: String, required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "Customer" },
    guestId: { type: String, default: "" },
    studentName: { type: String, default: "Student" },
    targetExam: { type: String, default: "Board Classes" },
    examDate: { type: String, default: "" },
    summary: { type: mongoose.Schema.Types.Mixed, default: {} },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const eduSprintLogSchema = new mongoose.Schema(
  {
    ownerKey: { type: String, required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "Customer" },
    guestId: { type: String, default: "" },
    studentName: { type: String, default: "Student" },
    dateKey: { type: String, required: true }, // YYYY-MM-DD
    exam: { type: String, default: "all" },
    score: { type: Number, default: 0 },
    maxScore: { type: Number, default: 5 },
    streakCount: { type: Number, default: 1 },
    coinsEarned: { type: Number, default: 10 },
  },
  { timestamps: true }
);

eduSprintLogSchema.index({ ownerKey: 1, dateKey: 1, exam: 1 }, { unique: true });
eduSprintLogSchema.index({ dateKey: 1, score: -1 });

const eduEnrollmentSchema = new mongoose.Schema(
  {
    enrollmentCode: { type: String, required: true, unique: true },
    courseOwner: { type: String, unique: true, sparse: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "Customer" },
    guestId: { type: String, default: "" },
    studentName: { type: String, required: true },
    phone: { type: String, default: "" },
    email: { type: String, default: "" },
    itemType: {
      type: String,
      enum: ["course", "test_series", "teacher_plan"],
      default: "course",
    },
    itemId: { type: String, required: true },
    itemTitle: { type: String, required: true },
    amount: { type: Number, default: 0 },
    currency: { type: String, default: "INR" },
    paymentStatus: {
      type: String,
      enum: ["free", "pending", "paid", "failed"],
      default: "pending",
    },
    razorpayOrderId: { type: String, default: "" },
    razorpayPaymentId: { type: String, default: "" },
  },
  { timestamps: true }
);

eduEnrollmentSchema.index({ userId: 1, createdAt: -1 });
eduEnrollmentSchema.index({ itemType: 1, itemId: 1, paymentStatus: 1 });
eduEnrollmentSchema.index({ phone: 1, itemId: 1 });

const eduCenterSchema = new mongoose.Schema(
  {
    centerId: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    centerType: { type: String, default: "Head Office & Study Centre" },
    city: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true },
    pincode: { type: String, default: "", trim: true },
    address: { type: String, required: true },
    landmark: { type: String, default: "" },
    phone: { type: String, default: "" },
    email: { type: String, default: "" },
    timings: { type: String, default: "Mon–Sat, 9:00 AM – 8:00 PM" },
    examTracks: [{ type: String }],
    facilities: [{ type: String }],
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
    mapUrl: { type: String, default: "" },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

eduCenterSchema.index({ state: 1, city: 1, isActive: 1 });
eduCenterSchema.index({ pincode: 1 });

const eduSchoolItemSchema = new mongoose.Schema(
  {
    itemId: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    itemType: {
      type: String,
      enum: ["books", "uniforms", "stationery", "bags", "lab_kits"],
      required: true,
      default: "books",
    },
    schoolName: { type: String, default: "All Schools", trim: true },
    board: { type: String, default: "All", trim: true },
    classLabel: { type: String, default: "All Classes", trim: true },
    brand: { type: String, default: "Sabjab Education" },
    price: { type: Number, required: true },
    mrp: { type: Number, default: 0 },
    unit: { type: String, default: "1 Set" },
    sizes: [{ type: String }],
    image: { type: String, default: "" },
    description: { type: String, default: "" },
    stock: { type: Number, default: 50 },
    city: { type: String, default: "Gwalior", trim: true },
    state: { type: String, default: "Madhya Pradesh", trim: true },
    pincode: { type: String, default: "474020", trim: true },
    latitude: { type: Number, default: 26.2183 },
    longitude: { type: Number, default: 78.1828 },
    productRef: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

eduSchoolItemSchema.index({ itemType: 1, state: 1, city: 1, isActive: 1 });
eduSchoolItemSchema.index({ schoolName: 1, classLabel: 1 });

const eduInstituteSchema = new mongoose.Schema(
  {
    instituteId: { type: String, required: true, unique: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    name: { type: String, required: true, trim: true },
    instituteType: {
      type: String,
      enum: ["coaching", "school", "college"],
      required: true,
      default: "coaching",
    },
    tagline: { type: String, default: "" },
    city: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true },
    pincode: { type: String, default: "", trim: true },
    area: { type: String, default: "", trim: true },
    address: { type: String, required: true },
    phone: { type: String, default: "" },
    email: { type: String, default: "" },
    website: { type: String, default: "" },
    brochureUrl: { type: String, default: "" },
    imageUrl: { type: String, default: "" },
    boardOrAffiliation: { type: String, default: "" },
    examTracks: [{ type: String }],
    streams: [{ type: String }],
    feesMin: { type: Number, default: 0 },
    feesMax: { type: Number, default: 0 },
    feesLabel: { type: String, default: "Contact for fees" },
    establishedYear: { type: Number, default: null },
    batchSize: { type: String, default: "" },
    highlights: [{ type: String }],
    scores: {
      academics: { type: Number, default: 80, min: 0, max: 100 },
      faculty: { type: Number, default: 80, min: 0, max: 100 },
      results: { type: Number, default: 78, min: 0, max: 100 },
      infrastructure: { type: Number, default: 75, min: 0, max: 100 },
      feesValue: { type: Number, default: 80, min: 0, max: 100 },
    },
    overallScore: { type: Number, default: 79, min: 0, max: 100 },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviewsCount: { type: Number, default: 0 },
    rankOverride: { type: Number, default: null },
    verified: { type: Boolean, default: false },
    isClaimed: { type: Boolean, default: false },
    isDemo: { type: Boolean, default: false },
    latitude: { type: Number, default: 26.2183 },
    longitude: { type: Number, default: 78.1828 },
    mapUrl: { type: String, default: "" },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

eduInstituteSchema.index({ city: 1, instituteType: 1, isActive: 1, overallScore: -1 });
eduInstituteSchema.index({ state: 1, instituteType: 1, isActive: 1 });
eduInstituteSchema.index({ pincode: 1 });

const eduInstituteReviewSchema = new mongoose.Schema(
  {
    instituteId: { type: String, required: true, index: true },
    instituteSlug: { type: String, default: "" },
    studentName: { type: String, required: true, trim: true },
    role: { type: String, enum: ["Student", "Parent", "Alumni"], default: "Student" },
    rating: { type: Number, required: true, min: 1, max: 5 },
    examOrClass: { type: String, default: "" },
    comment: { type: String, required: true, trim: true },
    status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
  },
  { timestamps: true }
);

const eduCounselingLeadSchema = new mongoose.Schema(
  {
    studentName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, default: "", trim: true },
    city: { type: String, default: "", trim: true },
    state: { type: String, default: "", trim: true },
    currentClass: { type: String, default: "" },
    targetExamOrStream: { type: String, default: "" },
    instituteId: { type: String, default: "" },
    instituteName: { type: String, default: "" },
    preferredMode: {
      type: String,
      enum: ["Call", "WhatsApp", "Visit Centre"],
      default: "Call",
    },
    notes: { type: String, default: "" },
    status: {
      type: String,
      enum: ["new", "contacted", "scheduled", "closed"],
      default: "new",
    },
  },
  { timestamps: true }
);

eduCounselingLeadSchema.index({ status: 1, createdAt: -1 });

/* ---------- Education News & Results Bulletins ---------- */
const eduBulletinSchema = new mongoose.Schema(
  {
    bulletinId: { type: String, required: true, unique: true, trim: true },
    expiresAt: Date,
    archived: Boolean,
    imported: Boolean,
    title: { type: String, required: true, trim: true },
    summary: { type: String, default: "" },
    body: { type: String, default: "" },
    category: {
      type: String,
      enum: [
        "result",
        "admit_card",
        "exam_date",
        "answer_key",
        "scholarship",
        "counseling",
        "admission",
        "news",
      ],
      default: "news",
    },
    examTag: {
      type: String,
      enum: ["all", "class9", "class10", "class11", "class12", "neet", "jee_main", "jee_adv"],
      default: "all",
    },
    board: { type: String, default: "All Boards", trim: true },
    badge: { type: String, default: "NEW", trim: true },
    dateLabel: { type: String, default: "", trim: true },
    importantDates: [
      {
        label: { type: String },
        date: { type: String },
      },
    ],
    officialUrl: { type: String, default: "", trim: true },
    actionScreen: { type: String, default: "", trim: true },
    imageUrl: { type: String, default: "", trim: true },
    isBreaking: { type: Boolean, default: false },
    isPinned: { type: Boolean, default: false },
    priority: { type: Number, default: 10 },
    targetPlatform: {
      type: String,
      enum: ["all", "app", "web"],
      default: "all",
    },
    status: {
      type: String,
      enum: ["published", "draft"],
      default: "published",
    },
  },
  { timestamps: true }
);

eduBulletinSchema.index({ status: 1, isPinned: -1, priority: 1, createdAt: -1 });
eduBulletinSchema.index({ category: 1, examTag: 1, status: 1 });

/* ---------- Backend-Driven Education Home Page Components ---------- */
export const EDU_COMPONENT_TYPES = [
  "BREAKING_TICKER",
  "HERO_BANNER",
  "RESULTS_BULLETIN_BOARD",
  "QUICK_ACTION_GRID",
  "IMPORTANT_DATES_BOARD",
  "NEWS_CAROUSEL",
  "PYQ_TRACK_STRIP",
  "SCHOOL_STORE_SCROLLER",
  "RANKINGS_SPOTLIGHT",
  "SMART_TOOLS_STRIP",
  "COURSES_SCROLLER",
  "PROMO_BANNER",
];

const eduHomeComponentSchema = new mongoose.Schema(
  {
    componentKey: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, default: "" },
    badge: { type: String, default: "" },
    type: {
      type: String,
      enum: EDU_COMPONENT_TYPES,
      required: true,
    },
    order: { type: Number, default: 10 },
    isActive: { type: Boolean, default: true },
    targetPlatform: {
      type: String,
      enum: ["all", "app", "web"],
      default: "all",
    },
    themeMode: {
      type: String,
      enum: ["light", "navy", "gold", "emerald"],
      default: "light",
    },
    backgroundColor: { type: String, default: "" },
    accentColor: { type: String, default: "" },
    buttonText: { type: String, default: "" },
    buttonScreen: { type: String, default: "" },
    buttonUrl: { type: String, default: "" },
    bannerImage: { type: String, default: "" },
    categoryFilter: { type: String, default: "all" },
    examFilter: { type: String, default: "all" },
    limit: { type: Number, default: 6 },
    items: { type: mongoose.Schema.Types.Mixed, default: [] },
  },
  { timestamps: true }
);

eduHomeComponentSchema.index({ isActive: 1, order: 1 });

export const EduCourse =
  mongoose.models.EduCourse || mongoose.model("EduCourse", eduCourseSchema);
export const EduQuestion =
  mongoose.models.EduQuestion || mongoose.model("EduQuestion", eduQuestionSchema);
export const EduStudyMaterial =
  mongoose.models.EduStudyMaterial ||
  mongoose.model("EduStudyMaterial", eduStudyMaterialSchema);
export const EduPaper =
  mongoose.models.EduPaper || mongoose.model("EduPaper", eduPaperSchema);
export const EduTestSeries =
  mongoose.models.EduTestSeries ||
  mongoose.model("EduTestSeries", eduTestSeriesSchema);
export const EduTestAttempt =
  mongoose.models.EduTestAttempt ||
  mongoose.model("EduTestAttempt", eduTestAttemptSchema);
export const EduMistake =
  mongoose.models.EduMistake || mongoose.model("EduMistake", eduMistakeSchema);
export const EduDoubtRequest =
  mongoose.models.EduDoubtRequest ||
  mongoose.model("EduDoubtRequest", eduDoubtRequestSchema);
export const EduSharedTest =
  mongoose.models.EduSharedTest ||
  mongoose.model("EduSharedTest", eduSharedTestSchema);
export const EduParentShare =
  mongoose.models.EduParentShare ||
  mongoose.model("EduParentShare", eduParentShareSchema);
export const EduSprintLog =
  mongoose.models.EduSprintLog ||
  mongoose.model("EduSprintLog", eduSprintLogSchema);
export const EduEnrollment =
  mongoose.models.EduEnrollment ||
  mongoose.model("EduEnrollment", eduEnrollmentSchema);
export const EduCenter =
  mongoose.models.EduCenter || mongoose.model("EduCenter", eduCenterSchema);
export const EduSchoolItem =
  mongoose.models.EduSchoolItem ||
  mongoose.model("EduSchoolItem", eduSchoolItemSchema);
export const EduInstitute =
  mongoose.models.EduInstitute ||
  mongoose.model("EduInstitute", eduInstituteSchema);
export const EduInstituteReview =
  mongoose.models.EduInstituteReview ||
  mongoose.model("EduInstituteReview", eduInstituteReviewSchema);
export const EduCounselingLead =
  mongoose.models.EduCounselingLead ||
  mongoose.model("EduCounselingLead", eduCounselingLeadSchema);
export const EduBulletin =
  mongoose.models.EduBulletin ||
  mongoose.model("EduBulletin", eduBulletinSchema);
const eduTopicSchema = new mongoose.Schema(
  {
    exam: { type: String, required: true, trim: true, lowercase: true },
    subject: { type: String, required: true, trim: true },
    chapter: { type: String, required: true, trim: true },
    code: { type: String, default: "", trim: true },
    title: { type: String, required: true, trim: true },
    order: { type: Number, default: 100 },
    subtopics: [{ type: String, trim: true }],
    source: { type: String, enum: ["ncert", "manager"], default: "ncert" },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);
eduTopicSchema.index({ exam: 1, subject: 1, chapter: 1, title: 1 }, { unique: true });
eduTopicSchema.index({ exam: 1, subject: 1, chapter: 1, order: 1 });

export const EduHomeComponent =
  mongoose.models.EduHomeComponent ||
  mongoose.model("EduHomeComponent", eduHomeComponentSchema);
export const EduTopic =
  mongoose.models.EduTopic || mongoose.model("EduTopic", eduTopicSchema);
