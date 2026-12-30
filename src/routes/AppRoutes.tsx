import { ReactNode } from 'react'
import { Route, Routes } from 'react-router-dom'
import { DefaultLayout } from '../layouts/DefaultLayout'
import { legalPages, notFoundPage } from './staticPages'

interface AppRoutesProps {
  home?: ReactNode
}

export function AppRoutes({ home }: AppRoutesProps) {
  return (
    <Routes>
      <Route path="/" element={<DefaultLayout />}>
        {home && <Route index element={home} />}
        {legalPages.map((page) => (
          <Route key={page.path} path={page.path} element={page.element} />
        ))}
        <Route path="*" element={notFoundPage.element} />
      </Route>
    </Routes>
  )
}
