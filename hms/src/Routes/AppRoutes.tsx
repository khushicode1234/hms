import React from 'react'
import Header from '../Components/Header/Header'
import Sidebar from '../Components/Sidebar/Sidebar'

const AppRoutes = () => {
  return (
    <div className="flex w-full min-h-50">
        <Sidebar/>
       <div className="flex-1 flex flex-col">
     <Header/>
     <main className='flex-1 p-4'>
     </main>
       </div>
      </div>
  );
};

export default AppRoutes;
