import { Link, Form } from "react-router";

// Local imports
import { Icons } from "../icons";
import type { User } from "@/types/type";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// types
interface UserProps {
  user: User;
}

const AuthDropDown = ({ user }: UserProps) => {
  if (!user) {
    return (
      <>
        <Button asChild>
          <Link to="/signin">
            Sign In <span className="sr-only">Sign In</span>
          </Link>
        </Button>
      </>
    );
  }
  const initialName = `${user.firstName.charAt(0) ?? ""}${user.lastName.charAt(0) ?? ""}`;
  return (
    <div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button className="size-8 rounded-full" variant="secondary">
            <Avatar className="size-8">
              <AvatarImage src={user.imageUrl} alt={initialName} />
              <AvatarFallback>{initialName}</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-64" align="end" forceMount>
          <DropdownMenuGroup>
            <DropdownMenuLabel>
              <div className="flex flex-col space-y-1">
                <p className="text-sm leading-none font-medium">
                  {user.firstName} {user.lastName}
                </p>
                <p className="text-sm leading-none text-muted-foreground">
                  {user.email}
                </p>
              </div>
            </DropdownMenuLabel>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem asChild>
              <Link to="#">
                <Icons.dashBoard className="mr-2 size-4" />
                Dashboard
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link to="#">
                <Icons.setting className="mr-2 size-4" />
                Settings
              </Link>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            {/* <Link to="/login">
              <Icons.exist className="mr-2 size-4" />
              Log Out
            </Link> */}
            <Form method="post" action="/logout">
              {" "}
              {/* Form from react-router */}
              <Button type="submit" className="w-full">
                Log Out
              </Button>
            </Form>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default AuthDropDown;
