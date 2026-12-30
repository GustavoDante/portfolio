import { Outlet } from 'react-router-dom'
import { LayoutContainer } from './styles'
import { Footer } from '../../pages/Home/components/Footer'
import { NavBar } from '../../pages/Home/components/NavBar'

export function DefaultLayout() {
  return (
    <LayoutContainer>
      <NavBar />
      <Outlet />
      <Footer />
    </LayoutContainer>
  )
}
