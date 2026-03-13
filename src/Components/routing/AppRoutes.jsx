import { Routes, Route } from "react-router-dom";
import Login from "../../pages/login";
import Signup from "../../pages/signup";
import ForgotPassword from "../ForgotPassword";
import ResetPassword from "../ResetPassword";
import ChangePassword from "../ChangePassword";
import Questions from "../../pages/Questions";
import Plan from "../../pages/Plan";
import Template from "../../pages/Template";
import Customize from "../../pages/Customize";
import Preview from "../../pages/Preview";
import PublicPortfolio from "../../pages/PublicPortfolio";

function AppRoutes() {
  return (
    <Routes>
      
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password/:token" element={<ResetPassword />} />
      <Route path="/change-password" element={<ChangePassword />} />
      <Route path="/questions" element={<Questions/>}/>
      <Route path="/plan" element={<Plan/>}/>
      <Route path="/template" element={<Template />} />
      <Route path="/customize" element={<Customize />} />
      <Route path="/preview" element={<Preview />} />
      <Route path="/p/:slug" element={<PublicPortfolio />} />
    </Routes>
  );
}

export default AppRoutes;