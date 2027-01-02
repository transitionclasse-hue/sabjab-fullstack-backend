import {
  listCourses,
  getCourseById,
  submitTeacherCourse,
  listStudyMaterials,
  trackMaterialDownload,
  listPapers,
  listTestSeries,
  listQuestions,
  getQuestionFacets,
  exportQuestions,
  searchQuestions,
  scanQuestion,
  createDoubtRequest,
  submitTestAttempt,
  listTestAttempts,
  getMistakeVault,
  reviewMistake,
  toggleMistakeBookmark,
  getPyqDna,
  getDailySprint,
  submitDailySprint,
  generatePaper,
  createSharedTest,
  getSharedTest,
  getSharedTestResults,
  createParentSnapshot,
  getParentSnapshot,
  createEnrollment,
  verifyEnrollmentPayment,
  listOfflineCenters,
  listSchoolStoreItems,
  getQuestionBySlug,
  getQuestionsSeoFeed,
  getQuestionsSitemapXml,
  getQuestionCardSvg,
  syncQuestionsFromHostinger,
  listInstitutes,
  getInstituteBySlug,
  submitInstituteReview,
  createCounselingLead,
  getRankingsSitemapXml,
  listEduBulletins,
  getEduHomeLayout,
  getPublicEduBranding,
  getPublicEduLogoSvg,
  listPublicEduTopics,
} from "../controllers/educationController.js";

/**
 * Additive Sabjab Education API routes.
 * Does NOT alter any existing grocery/classified/driver endpoints used by com.sabjab.app.
 */
export const educationRoutes = async (fastify) => {
  // Phase 1: Courses, Materials, Papers, Test Series
  fastify.get("/courses", listCourses);
  fastify.get("/courses/:courseId", getCourseById);
  fastify.post("/courses/publish", submitTeacherCourse);
  fastify.get("/materials", listStudyMaterials);
  fastify.post("/materials/:materialId/download", trackMaterialDownload);
  fastify.get("/papers", listPapers);
  fastify.get("/test-series", listTestSeries);

  // Phase 1: Question Bank, Search, OCR Scan & Doubt Flywheel
  fastify.get("/questions", listQuestions);
  fastify.get("/questions/facets", getQuestionFacets);
  fastify.get("/questions/export", exportQuestions);
  fastify.get("/questions/search", searchQuestions);
  fastify.get("/questions/seo-feed", getQuestionsSeoFeed);
  fastify.get("/questions/sitemap.xml", getQuestionsSitemapXml);
  fastify.get("/questions/by-slug/:slug", getQuestionBySlug);
  fastify.get("/questions/card/:slug", getQuestionCardSvg);
  fastify.post("/questions/sync-from-hostinger", syncQuestionsFromHostinger);
  fastify.post("/questions/scan", { bodyLimit: 13 * 1024 * 1024 }, scanQuestion);
  fastify.post("/questions/doubt-request", createDoubtRequest);

  // Phase 2: CBT Attempts & Mistake Vault (Spaced Repetition)
  fastify.post("/edu/tests/attempt", submitTestAttempt);
  fastify.get("/edu/tests/attempts", listTestAttempts);
  fastify.get("/edu/mistakes", getMistakeVault);
  fastify.post("/edu/mistakes/review", reviewMistake);
  fastify.post("/edu/mistakes/toggle-bookmark", toggleMistakeBookmark);

  // Phase 3: PYQ DNA, Daily Sprint, Digital Paper Generator, Teacher Mode, Parent Snapshot & Enrollment
  fastify.get("/questions/pyq-dna", getPyqDna);
  fastify.get("/questions/sprint", getDailySprint);
  fastify.post("/questions/sprint/submit", submitDailySprint);
  fastify.post("/questions/generate-paper", generatePaper);
  fastify.post("/edu/shared-tests", createSharedTest);
  fastify.get("/edu/shared-tests/:shareCode", getSharedTest);
  fastify.get("/edu/shared-tests/:shareCode/results", getSharedTestResults);
  fastify.post("/edu/parent-snapshot", createParentSnapshot);
  fastify.get("/edu/parent-snapshot/:shareCode", getParentSnapshot);
  fastify.post("/edu/enroll", createEnrollment);
  fastify.post("/edu/enroll/verify", verifyEnrollmentPayment);

  // Offline Study & Test Centres
  fastify.get("/edu/centers", listOfflineCenters);

  // Nearby School Store (Books, Uniforms, Stationery, Bags & Lab Kits)
  fastify.get("/edu/store", listSchoolStoreItems);

  // Location-Based Rankings (Coaching Classes, Schools & Colleges) & Counseling
  fastify.get("/edu/institutes", listInstitutes);
  fastify.get("/edu/institutes/:slug", getInstituteBySlug);
  fastify.post("/edu/institutes/:slug/review", submitInstituteReview);
  fastify.post("/edu/counseling", createCounselingLead);
  fastify.get("/edu/rankings/sitemap.xml", getRankingsSitemapXml);

  // Dynamic Backend-Driven Education Home Components & News/Results Bulletins
  fastify.get("/edu/home-layout", getEduHomeLayout);
  fastify.get("/edu/bulletins", listEduBulletins);

  // Public PDF / Brand Identity Config & Vector Fallback Logo
  fastify.get("/edu/branding", getPublicEduBranding);
  fastify.get("/edu/branding/logo.svg", getPublicEduLogoSvg);

  // Official NCERT Topics & Manager-Curated Subtopics
  fastify.get("/edu/topics", listPublicEduTopics);
};
