import { Routes, Route } from "react-router-dom";
import StagesPage from "../pages/StagesPage";
import LevelsPage from "../pages/LevelsPage";
import SemestersPage from "../pages/SemestersPage";
import SubjectsPage from "../pages/SubjectsPage";
import UnitsPage from "../pages/UnitsPage";
import LessonsPage from "../pages/LessonsPage";
import SubLevelsPage from "../pages/SubLevelsPage";

const Routers = () => {
  return (
    <Routes>
  <Route path="/" element={<StagesPage />} />
  <Route path="/levels" element={<LevelsPage />} />
  <Route path="/sublevels" element={<SubLevelsPage />} />
  <Route path="/semesters" element={<SemestersPage />} />
  <Route path="/subjects" element={<SubjectsPage />} />
  <Route path="/units" element={<UnitsPage />} />
  <Route path="/lessons" element={<LessonsPage />} />
</Routes>
  );
};

export default Routers;
