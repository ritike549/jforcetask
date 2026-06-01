import Feedback from "./component/Feedback"
import Registration from "./component/Registration"
import Login from "./component/Login"
import Admin from "./component/Admin"
import ProtectedRoute from "./component/ProtectedRoute"
import { Routes, Route, Navigate } from "react-router-dom"

const App = () => {
    return(
        <>
        <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/registration" element={<Registration />} />

            <Route
                path="/feedback"
                element={
                    <ProtectedRoute>
                        <Feedback />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/admin"
                element={
                    <ProtectedRoute>
                        <Admin />
                    </ProtectedRoute>
                }
            />

           
        </Routes>
        </>
    )
}
export default App