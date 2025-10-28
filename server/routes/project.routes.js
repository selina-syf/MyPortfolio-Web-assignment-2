import express from "express";
import projectCtrl from "../controllers/project.controller.js";
import userCtrl from "../controllers/user.controller.js";
import authCtrl from "../controllers/auth.controller.js";

const router = express.Router();
router
  .route("/api/projects")
  .get(authCtrl.requireSignin, projectCtrl.list)
  .post(authCtrl.requireSignin, projectCtrl.create)
  .delete(authCtrl.requireSignin, projectCtrl.removeAll);
router.param("userId", userCtrl.userByID);
router.param("projectId", projectCtrl.projectByID);
router
  .route("/api/projects/:userId/:projectId")
  .get(authCtrl.requireSignin, projectCtrl.read)
  .put(authCtrl.requireSignin, authCtrl.hasAuthorization, projectCtrl.update)
  .delete(
    authCtrl.requireSignin,
    authCtrl.hasAuthorization,
    projectCtrl.remove,
  );
export default router;
