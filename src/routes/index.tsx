import Cancel from "@/components/Cancel";
import Error from "@/components/Error";
import Load from "@/components/Load";
import Successful from "@/components/Successful";
import UnknownErr from "@/components/UnknownErr";
import Home from "@/pages/Home";
import { Route, Routes } from "react-router-dom";

export default function AppRoutes() {
    return (
        <>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/successful" element={<Successful />} />
                <Route path="/error" element={<Error />} />
                <Route path="/cancel" element={<Cancel />} />
                <Route path="/load" element={<Load />} />
                <Route path="/unknownErr" element={<UnknownErr />} />
            </Routes>
        </>
    )
}
