import { HashRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Overview from "./pages/Overview";
import NewAnalysis from "./pages/NewAnalysis";
import AnalysisResult from "./pages/AnalysisResult";
import Journeys from "./pages/Journeys";
import Demos from "./pages/Demos";
import Insights from "./pages/Insights";
import ResponsibleAI from "./pages/ResponsibleAI";
import Settings from "./pages/Settings";

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Overview />} />
          <Route path="nouvelle" element={<NewAnalysis />} />
          <Route path="parcours" element={<Journeys />} />
          <Route path="demos" element={<Demos />} />
          <Route path="insights" element={<Insights />} />
          <Route path="analysis/:id" element={<AnalysisResult />} />
          <Route path="ia-responsable" element={<ResponsibleAI />} />
          <Route path="parametres" element={<Settings />} />
          <Route path="*" element={<Overview />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
