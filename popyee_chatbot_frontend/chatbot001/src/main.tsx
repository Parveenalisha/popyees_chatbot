// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.tsx'

// createRoot(document.getElementById('root')!).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )


import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

//  Import React Query essentials
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

//  (optional but useful) for debugging queries
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

//  Create a QueryClient instance
const queryClient = new QueryClient()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/*  Wrap your app in QueryClientProvider */}
    <QueryClientProvider client={queryClient}>
      <App />
      {/*  Optional devtools for inspecting queries */}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  </StrictMode>,
)
