import { Outlet } from "react-router";
import { Layout } from '~/components/Layout'

export default function PagesLayout() {
  return (
    <div className="flex w-full h-full min-h-screen bg-background">
      <Layout>
        <Outlet />
      </Layout>
    </div>
  )
}
