import express from "express";
import contactCtrl from "../controllers/contact.controller.js";
import userCtrl from "../controllers/user.controller.js";
import authCtrl from "../controllers/auth.controller.js";

const router = express.Router();
router
  .route("/api/contacts")
  .get(authCtrl.requireSignin, contactCtrl.list)
  .post(authCtrl.requireSignin, contactCtrl.create)
  .delete(authCtrl.requireSignin, contactCtrl.removeAll);
router.param("userId", userCtrl.userByID);
router.param("contactId", contactCtrl.contactByID);
router
  .route("/api/contacts/:userId/:contactId")
  .get(authCtrl.requireSignin, contactCtrl.read)
  .put(authCtrl.requireSignin, authCtrl.hasAuthorization, contactCtrl.update)
  .delete(
    authCtrl.requireSignin,
    authCtrl.hasAuthorization,
    contactCtrl.remove,
  );
export default router;
