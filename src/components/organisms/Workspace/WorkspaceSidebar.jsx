import {
  BellIcon,
  HomeIcon,
  MessageSquareIcon,
  MoreHorizontalIcon,
} from "lucide-react";

import { UserButton } from "@/components/atoms/UserButton/UserButton";
import { SidebarButton } from "@/components/molecules/SidebarButton/SidebarButton";

export const WorkspaceSidebar = () => {
  return (
    <aside className="flex min-h-screen w-18 shrink-0 flex-col items-center bg-[#350d36] py-3">
      <nav aria-label="Workspace navigation" className="flex flex-col items-center gap-3">
        <SidebarButton Icon={HomeIcon} label="Home" />
        <SidebarButton Icon={MessageSquareIcon} label="DMs" />
        <SidebarButton Icon={BellIcon} label="Notifications" />
        <SidebarButton Icon={MoreHorizontalIcon} label="More" />
      </nav>
      <UserButton className="mt-auto" />
    </aside>
  );
};
