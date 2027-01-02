import { getEduSections, updateEduSections, updateEduFooterStyle, estimatePricing, getPricingConfig, updatePricingConfig, checkSlotPromotions } from "../controllers/pricing.js";
import { verifyManager } from "../middleware/auth.js";

export const pricingRoutes = async (fastify) => {
  fastify.get("/pricing-config", getPricingConfig); // Public — apps need this
  fastify.get("/edu/sections", getEduSections);
  fastify.put("/manager/edu/sections", { preHandler: [verifyManager] }, updateEduSections);
  fastify.put("/manager/edu/footer-style", { preHandler: [verifyManager] }, updateEduFooterStyle);
  fastify.put("/pricing-config", { preHandler: [verifyManager] }, updatePricingConfig); // 🔒 Protected
  fastify.post("/pricing-estimate", estimatePricing); // Public — checkout needs this
  fastify.get("/slot-promotions/check", checkSlotPromotions); // Public — apps need this
};
