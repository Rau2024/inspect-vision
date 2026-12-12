import { createRoute } from '@tanstack/react-router'
import { rootRoute } from './__root'

function HomePage() {
  return (
    <main>
      <h1>Inspect-Vision</h1>
      <p>AI-powered visual quality inspection</p>
      <p>Textile and fashion quality control platform.</p>
    </main>
  )
}

export const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
})
