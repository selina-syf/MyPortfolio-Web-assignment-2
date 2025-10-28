import express from "express";
import educationCtrl from "../controllers/education.controller.js";
import userCtrl from "../controllers/user.controller.js";
import authCtrl from "../controllers/auth.controller.js";

const router = express.Router();
router
  .route("/api/educations")
  .get(authCtrl.requireSignin, educationCtrl.list)
  .post(authCtrl.requireSignin, educationCtrl.create)
  .delete(authCtrl.requireSignin, educationCtrl.removeAll);
router.param("userId", userCtrl.userByID);
router.param("educationId", educationCtrl.educationByID);
router
  .route("/api/educations/:userId/:educationId")
  .get(authCtrl.requireSignin, educationCtrl.read)
  .put(authCtrl.requireSignin, authCtrl.hasAuthorization, educationCtrl.update)
  .delete(
    authCtrl.requireSignin,
    authCtrl.hasAuthorization,
    educationCtrl.remove,
  );
export default router;
