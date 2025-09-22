import { Route, BrowserRouter as Router, Routes } from 'react-router'
import Catalog from '@/pages/Catalog'

const AppRoutes = () => {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Catalog />} />
            </Routes>
        </Router>
    )
}

export default AppRoutes
