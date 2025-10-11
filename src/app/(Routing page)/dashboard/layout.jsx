"use client"
import DashboardSidebar from '@/app/Components/DashboardSidedbar'
import React from 'react'

export default function layout({ children }) {
    return (    
            <div className='flex'>
               <DashboardSidebar />
                <main className=''> {children}</main>
            </div>
    )
}
