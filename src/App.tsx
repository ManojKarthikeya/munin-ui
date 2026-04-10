import { createBrowserRouter, RouterProvider } from "react-router-dom"
import { Layout } from "@/components/layout"
import { Chat } from "@/components/chat"
import { Settings } from "@/components/settings"

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Chat /> },
      { path: "chat/:sessionId", element: <Chat /> },
      { path: "settings", element: <Settings /> },
    ],
  },
])

export function App() {
  return <RouterProvider router={router} />
}

export default App
