import { Route, Routes } from 'react-router'
import { SiteLayout } from '@/components/site-layout/SiteLayout'
import { DrawPage } from '@/pages/draw/DrawPage'
import { NotFoundPage } from '@/pages/not-found/NotFoundPage'
import { StudyCardPage, StudyPage } from '@/pages/study/StudyPage'

export function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<DrawPage />} />
        <Route path="study" element={<StudyPage />} />
        <Route path="study/:cardId" element={<StudyCardPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
