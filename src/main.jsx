import { createRoot } from 'react-dom/client'
import { RouterProvider } from "react-router/dom";
import { MantineProvider } from '@mantine/core';
import router from './router/Router';
import '@mantine/core/styles.css';
import '@mantine/dates/styles.css';

createRoot(document.getElementById('root')).render(
   <MantineProvider >
     <RouterProvider router={router} />
   </MantineProvider>
)