import { Routes, Route, useLocation } from 'react-router-dom'
import { lazy, Suspense, useEffect } from 'react'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import PageLoader from './components/PageLoader'
import Home from './pages/home/Home'
import { useReveal } from './hooks/useReveal'
import { useLang } from './i18n/LanguageContext'

// Home is eager (landing page); every other page is split into its own chunk
const About = lazy(() => import('./pages/about/About'))
const News = lazy(() => import('./pages/news/News'))
const NewsDetails = lazy(() => import('./pages/news/NewsDetails'))
const Calendar = lazy(() => import('./pages/calendar/Calendar'))
const EventDetails = lazy(() => import('./pages/calendar/EventDetails'))
const Guide = lazy(() => import('./pages/guide/Guide'))
const Profile = lazy(() => import('./pages/guide/Profile'))
const GuideForm = lazy(() => import('./pages/guide/GuideForm'))
const Library = lazy(() => import('./pages/library/Library'))
const LibraryDoc = lazy(() => import('./pages/library/LibraryDoc'))
const Advisory = lazy(() => import('./pages/services/Advisory'))
const Channels = lazy(() => import('./pages/services/Channels'))
const Plans = lazy(() => import('./pages/plans/Plans'))
const SignIn = lazy(() => import('./pages/auth/Auth').then((m) => ({ default: m.SignIn })))
const SignUp = lazy(() => import('./pages/auth/Auth').then((m) => ({ default: m.SignUp })))
const Contact = lazy(() => import('./pages/contact/Contact'))
const Tools = lazy(() => import('./pages/tools/Tools'))
const Membership = lazy(() => import('./pages/membership/Membership'))
const Account = lazy(() => import('./pages/account/Account'))
const Upgrade = lazy(() => import('./pages/account/Account').then((m) => ({ default: m.Upgrade })))
const Data = lazy(() => import('./pages/data/Data'))
const NotFound = lazy(() => import('./pages/misc/NotFound'))

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior }) }, [pathname])
  return null
}

export default function App() {
  const { pathname } = useLocation()
  useReveal(pathname)
  const { lang } = useLang()
  return (
    <>
      <a href="#main" className="skip-link">{lang === 'ar' ? 'تخطي إلى المحتوى' : 'Skip to content'}</a>
      <ScrollTop />
      <Header />
      <main id="main" key={pathname} className="page-enter">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/news" element={<News />} />
            <Route path="/news/:id" element={<NewsDetails />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/calendar/:id" element={<EventDetails />} />
            <Route path="/guide" element={<Guide />} />
            <Route path="/guide/request" element={<GuideForm />} />
            <Route path="/guide/:id" element={<Profile />} />
            <Route path="/library" element={<Library />} />
            <Route path="/library/:cat/:id" element={<LibraryDoc />} />
            <Route path="/plans" element={<Plans />} />
            <Route path="/sign-up" element={<SignUp />} />
            <Route path="/sign-in" element={<SignIn />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/advisory" element={<Advisory />} />
            <Route path="/channels" element={<Channels />} />
            <Route path="/tools" element={<Tools />} />
            <Route path="/membership" element={<Membership />} />
            <Route path="/account" element={<Account />} />
            <Route path="/subscription/upgrade" element={<Upgrade />} />
            <Route path="/data" element={<Data />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
