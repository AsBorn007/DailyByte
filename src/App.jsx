
import { createBrowserRouter , RouterProvider } from 'react-router-dom'
import Layout from './Layout/Layout'
import Home from './Pages/Home/Home'
import Category from './Pages/Category/Category.jsx'


const router = createBrowserRouter([
  {
    path:"/",
    element:<Layout/>,
    children:[
      {
        path:"/",
        element:<Home/>
      },
      {
        path:"/category",
        element:<Category/>
      },
    ]
  }
])
 const App = () => {
  return <RouterProvider router={router}></RouterProvider>
}
export default App