import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/hooks/context/useAuth";
import { LogOutIcon, Settings } from "lucide-react";

export const UserButton = () => {
  const { auth } = useAuth();
  return (
    <DropdownMenu className="absolute top-4 right-4">
      <DropdownMenuTrigger className="cursor-pointer">
        <Avatar>
          <AvatarImage
            className="object-cover"
            src={auth?.user?.avatar}
            alt={auth.user?.name}
          />
          <AvatarFallback>
            {auth.user?.username[0].toUpperCase()}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <p className="px-2 py-1.5 text-sm font-medium">{auth.user?.username}</p>
        <DropdownMenuItem className="flex items-center gap-2 cursor-pointer">
          <Settings /> Settings
        </DropdownMenuItem>
        <DropdownMenuItem className="flex items-center gap-2 cursor-pointer">
          <LogOutIcon /> Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
