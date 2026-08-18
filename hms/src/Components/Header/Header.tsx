import React from 'react'
import { ActionIcon } from '@mantine/core';
import { IconLayoutSidebarLeftCollapse } from '@tabler/icons-react';
import ProfileMenu from './ProfileMenu';
const Header = () => {
  return (
     <div className="bg-blue-100 h-20 p-3 flex justify-between px-5 items-center">
       <ActionIcon variant="transparent" size="xl" aria-label="Settings">
      < IconLayoutSidebarLeftCollapse style={{ width: '70%', height: '70%' }} />
    </ActionIcon>
    <ProfileMenu/>
     </div>
  );
};

export default Header;
