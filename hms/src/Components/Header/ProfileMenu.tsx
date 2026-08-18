import { Menu, Button, Text } from '@mantine/core';

import {
  GearSix,
  MagnifyingGlass,
  Image,
  ChatCircle,
  Trash,
  ArrowsLeftRight
} from '@phosphor-icons/react';

const ProfileMenu = () => {
  return (
    <Menu shadow="md" width={200}>
      <Menu.Target>
        <div className='flex items-center gap-3' style={{ cursor: 'pointer' }}>
          <span>Khushi</span>
          <img src="/avatar.png" alt="its me" className="w-8 h-8 rounded-full" />
        </div>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Label>Application</Menu.Label>

        <Menu.Item leftSection={<GearSix size={14} />}>
          Settings
        </Menu.Item>

        <Menu.Item leftSection={<ChatCircle size={14} />}>
          Messages
        </Menu.Item>

        <Menu.Item leftSection={<Image size={14} />}>
          Gallery
        </Menu.Item>

        <Menu.Item
          leftSection={<MagnifyingGlass size={14} />}
          rightSection={
            <Text size="xs" c="dimmed">
              ⌘K
            </Text>
          }
        >
          Search
        </Menu.Item>

        <Menu.Divider />

        <Menu.Label>Danger zone</Menu.Label>

        <Menu.Item
          leftSection={<ArrowsLeftRight size={14} />}
        >
          Transfer my data
        </Menu.Item>

        <Menu.Item
          color="red"
          leftSection={<Trash size={14} />}
        >
          Delete my account
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
};

export default ProfileMenu;