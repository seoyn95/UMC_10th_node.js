import dotenv from "dotenv";
import express, { Express, Response } from "express";
import cors from "cors";
import { handleUserSignUp, handleListMemberReviews, handleListMemberMissions } from "./modules/users/controllers/user.controller.js";
import { handleAddStore, handleListStoreReviews, handleListStoreMissions } from "./modules/stores/controllers/store.controller.js";
import { handleAddReview } from "./modules/reviews/controllers/review.controller.js";
import { handleAddMission, handleAddMemberMission, handleCompleteMemberMission } from "./modules/missions/controllers/mission.controller.js";

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get("/", (_req, res: Response) => {
  res.send("Hello World! This is TypeScript Server!");
});

app.post("/api/v1/users/signup", handleUserSignUp);
app.get("/api/v1/members/:memberId/reviews", handleListMemberReviews);
app.get("/api/v1/members/:memberId/missions", handleListMemberMissions);

app.post("/api/v1/stores", handleAddStore);
app.get("/api/v1/stores/:storeId/reviews", handleListStoreReviews);
app.get("/api/v1/stores/:storeId/missions", handleListStoreMissions);

app.post("/api/v1/reviews", handleAddReview);

app.post("/api/v1/missions", handleAddMission);
app.post("/api/v1/member-missions", handleAddMemberMission);
app.patch("/api/v1/member-missions/:memberMissionId", handleCompleteMemberMission);

app.listen(port, () => {
  console.log(`[server]: Server is running at http://localhost:${port}`);
});
