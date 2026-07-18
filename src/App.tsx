import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import FormWrapper from './components/FormComponent/FormWrapper'
import Dashboard from './components/Dashboard/Dashboard'
import { FDProvider } from './context/DataContext'
import BackHeader from './components/BackHeader/BackHeader'

function App() {
  return (
    <FDProvider>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/addForm" element={
          <>
            <BackHeader />
            <main>
              <FormWrapper />
            </main>
          </>
        } />
        <Route path="/dashboard" element={<><BackHeader /><main><Dashboard /></main></>} />
      </Routes >
    </FDProvider >
  )
}

export default App