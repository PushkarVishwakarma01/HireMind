import { Routes, Route, Navigate } from "react-router-dom";

import Layout from "./layout/Layout";
import Dashboard from "./pages/Dashboard";
import FindJobs from "./pages/FindJobs";
import AppliedJobs from "./pages/AppliedJobs";
import Opportunities from "./pages/Opportunities";
import Messages from "./pages/Messages";
import Settings from "./pages/Settings";
import Resources from "./pages/Resources";
import ATSAnalyzer from "./pages/ATSAnalyzer";

export default function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path="/" element={<Navigate to="/dashboard" />} />

                <Route path="/dashboard" element={<Dashboard />} />

                <Route path="/findjobs" element={<FindJobs />} />

                <Route path="/appliedjobs" element={<AppliedJobs />} />

                <Route path="/opportunities" element={<Opportunities />} />

                <Route path="/messages" element={<Messages />} />

                <Route path="/resources" element={<Resources />} />

                <Route path="/settings" element={<Settings />} />

                <Route path="/ats" element={<ATSAnalyzer />} />
            </Route>
        </Routes>
    );
}




// import { Routes, Route, Navigate } from "react-router-dom";

// import Dashboard from "./pages/Dashboard";
// import FindJobs from "./pages/FindJobs";
// import AppliedJobs from "./pages/AppliedJobs";
// import Opportunities from "./pages/Opportunities";
// import Messages from "./pages/Messages";
// import Settings from "./pages/Settings";
// import Resources from "./pages/Resources";
// import ATSAnalyzer from "./pages/ATSAnalyzer";

// export default function App() {
//     return (
//         <Routes>

//             <Route path="/" element={<Navigate to="/dashboard" />} />

//             <Route path="/dashboard" element={<Dashboard />} />

//             <Route path="/findjobs" element={<FindJobs />} />

//             <Route path="/appliedjobs" element={<AppliedJobs />} />

//             <Route path="/opportunities" element={<Opportunities />} />

//             <Route path="/messages" element={<Messages />} />

//             <Route path="/resources" element={<Resources />} />

//             <Route path="/settings" element={<Settings />} />

//             <Route path="/ats" element={<ATSAnalyzer />} />

//         </Routes>
//     );
// }