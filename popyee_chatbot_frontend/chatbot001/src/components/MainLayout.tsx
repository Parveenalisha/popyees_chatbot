// // import React from 'react'

// import { Outlet } from "react-router-dom"
// import { AppSidebar } from "./AppSidebar"
// import { SidebarProvider } from "./ui/sidebar"
// import Navbar from "./Navbar"

// const MainLayout = () => {
//   return (
//     <div className="h-screen w-screen flex bg-black text-white">
//       <SidebarProvider>
//         <AppSidebar />
//           <main className="w-flex h-screen flex flex-col">
//             <Navbar />
//             {<Outlet />}
//           </main>
//       </SidebarProvider>
//     </div>
//   )
// }

// export default MainLayout

import { Outlet } from "react-router-dom"
import {AppSidebar} from "./AppSidebar"
import { SidebarProvider } from "./ui/sidebar"
import Navbar from "./Navbar"

const MainLayout = () => {
  return (
    <div className="flex h-screen w-screen bg-black text-white overflow-hidden">
      {/* Sidebar */}
      <SidebarProvider>
        <AppSidebar />

        {/* Main section */}
        <main className="flex flex-col flex-1 h-full">
          <Navbar />

          {/* Main content area */}
          <div className="flex-1 flex flex-col justify-between px-6 py-6 overflow-y-auto">
            <Outlet />
          </div>
        </main>
      </SidebarProvider>
    </div>
  )
}

export default MainLayout

