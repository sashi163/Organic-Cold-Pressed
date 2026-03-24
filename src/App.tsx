/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import Home from '@/pages/Home';
import Shop from '@/pages/Shop';
import ProductDetail from '@/pages/ProductDetail';
import About from '@/pages/About';
import Cleanses from '@/pages/Cleanses';
import FAQ from '@/pages/FAQ';
import Contact from '@/pages/Contact';
import Blog from '@/pages/Blog';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'shop', element: <Shop /> },
      { path: 'product/:id', element: <ProductDetail /> },
      { path: 'about', element: <About /> },
      { path: 'cleanses', element: <Cleanses /> },
      { path: 'faq', element: <FAQ /> },
      { path: 'contact', element: <Contact /> },
      { path: 'blog', element: <Blog /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
