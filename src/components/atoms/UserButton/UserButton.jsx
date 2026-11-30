import { useCreateWorkspaceModal } from "@/hooks/context/useCreateWorkspaceModal";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "@/components/ui/toast-manager";
import { useAuth } from "@/hooks/context/useAuth";
import { LogOutIcon, PencilIcon, Settings } from "lucide-react";
import { useNavigate } from "react-router";

export const UserButton = ({ className = "absolute right-4 top-4" }) => {
  const { auth, logout } = useAuth();
  const navigate = useNavigate();
  const { setOpenCreateWorkspaceModal } = useCreateWorkspaceModal();

  async function handleLogout() {
    await logout();
    toast.add({
      title: "Logged Out",
      description: "You will be redirected to the sign in page.",
      type: "success",
    });
    navigate("/auth/signin");
  }

  const handleOpenCreateWorkspaceModal = () => {
    setOpenCreateWorkspaceModal(true);
  };

  return (
    <div className={className}>
      <DropdownMenu>
      <DropdownMenuTrigger className="cursor-pointer">
        <Avatar>
          <AvatarImage
            className="object-cover"
            src={auth?.user?.avatar}
            alt={auth.user?.name}
          />
          <AvatarFallback>
            {auth.user?.username?.[0]?.toUpperCase() ?? "U"}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <p className="px-2 py-1.5 text-sm font-medium">{auth.user?.username}</p>
        <DropdownMenuItem
          onClick={handleOpenCreateWorkspaceModal}
          className="flex items-center gap-2 cursor-pointer"
        >
          <PencilIcon /> Create Workspace
        </DropdownMenuItem>
        <DropdownMenuItem className="flex items-center gap-2 cursor-pointer">
          <Settings /> Settings
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={handleLogout}
          className="flex items-center gap-2 cursor-pointer"
        >
          <LogOutIcon /> Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};
