import React from 'react'
import { ActionIcon } from '@mantine/core';
import { IconLayoutSidebarLeftCollapse } from '@tabler/icons-react';
const Header = () => {
  return (
     <header className="bg-blue-100 h-20 p-3">
       <ActionIcon variant="outline" size="xl" aria-label="Settings">
      < IconLayoutSidebarLeftCollapse style={{ width: '70%', height: '70%' }} />
    </ActionIcon>
     </header>
  );
};

export default Header;
