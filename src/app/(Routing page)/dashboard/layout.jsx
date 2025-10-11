"use client"
import DashboardSidebar from '@/app/Components/DashboardSidedbar'
import React from 'react'

export default function layout({ children }) {
    return (    
            <div className='flex gap-4'>
               <DashboardSidebar />
                <main className='w-[80%]'> {children}</main>
            </div>
    )
}
