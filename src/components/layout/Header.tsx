import { Link, useNavigate } from 'react-router-dom';
import { db } from '../../services/mockData';
import { Button } from '../ui/button';
import { 
  Bell, 
  Search, 
  Menu, 
  LogOut, 
  Type, 
  Maximize, 
  Minimize,
  Bookmark, 
  Mail,
  User,
  LayoutDashboard,
  Calendar,
  BookOpen,
  GraduationCap,
  FileText,
  CreditCard,
  Wifi,
  Settings
} from 'lucide-react';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '../ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { 
  CommandDialog, 
  CommandInput, 
  CommandList, 
  CommandEmpty, 
  CommandGroup, 
  CommandItem, 
  CommandSeparator 
} from '../ui/command';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { cn } from '../ui/utils';

interface HeaderProps {
  toggleSidebar: () => void;
}

export function Header({ toggleSidebar }: HeaderProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [openSearch, setOpenSearch] = useState(false);
  const { layout } = useTheme();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpenSearch((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        setIsFullscreen(true);
      } else {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
          setIsFullscreen(false);
        }
      }
    } catch (err) {
      console.error("Fullscreen error:", err);
      toast.error("Fullscreen mode is not supported in this environment");
    }
  };

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
  };

  const runCommand = (command: () => void) => {
    setOpenSearch(false);
    command();
  };

  const isMaterial = layout === 'material';
  const isCentered = layout === 'centered';

  return (
    <header className={cn(
      "sticky top-0 z-30 flex h-16 w-full items-center justify-between px-6 transition-all duration-300",
      isMaterial ? "bg-[#3f51b5] text-white shadow-md" : "bg-white shadow-sm/50",
      isCentered && "max-w-7xl mx-auto rounded-b-xl"
    )}>
      <div className="flex items-center gap-4">
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={toggleSidebar} 
          className={cn(
            "hover:bg-gray-100", 
            isMaterial ? "text-white hover:bg-white/10" : "text-gray-500"
          )}
        >
          <Menu className="h-6 w-6" />
        </Button>
      </div>

      <div className="flex items-center gap-1 md:gap-2">
        {/* Text Options */}
        <Button 
          variant="ghost" 
          size="icon" 
          className={cn("hidden md:flex", isMaterial ? "text-white hover:bg-white/10" : "text-gray-500 hover:text-gray-900")}
          onClick={() => toast.info("Font size adjustment settings")}
        >
          <Type className="h-5 w-5" />
        </Button>

        {/* Fullscreen */}
        <Button 
          variant="ghost" 
          size="icon" 
          className={cn("hidden md:flex", isMaterial ? "text-white hover:bg-white/10" : "text-gray-500 hover:text-gray-900")}
          onClick={toggleFullscreen}
        >
          {isFullscreen ? <Minimize className="h-5 w-5" /> : <Maximize className="h-5 w-5" />}
        </Button>

        {/* Search Toggle */}
        <Button 
          variant="ghost" 
          size="icon" 
          className={cn(isMaterial ? "text-white hover:bg-white/10" : "text-gray-500 hover:text-gray-900")}
          onClick={() => setOpenSearch(true)}
        >
          <Search className="h-5 w-5" />
        </Button>

        {/* Bookmark */}
        <Button 
          variant="ghost" 
          size="icon" 
          className={cn("hidden md:flex", isMaterial ? "text-white hover:bg-white/10" : "text-gray-500 hover:text-gray-900")}
          onClick={() => toast.success("Page added to bookmarks")}
        >
          <Bookmark className="h-5 w-5" />
        </Button>

        {/* Mail */}
        <Button 
          variant="ghost" 
          size="icon" 
          className={cn("hidden md:flex", isMaterial ? "text-white hover:bg-white/10" : "text-gray-500 hover:text-gray-900")}
          asChild
        >
          <Link to="/other/mail">
            <Mail className="h-5 w-5" />
          </Link>
        </Button>

        {/* Notification */}
        <DropdownMenu>
           <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className={cn("relative", isMaterial ? "text-white hover:bg-white/10" : "text-gray-500 hover:text-gray-900")}>
                <Bell className="h-5 w-5" />
                <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full border border-white"></span>
              </Button>
           </DropdownMenuTrigger>
           <DropdownMenuContent align="end" className="w-80">
              <DropdownMenuLabel>Notifications</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <div className="max-h-[300px] overflow-y-auto p-2 space-y-2">
                 <div className="p-2 hover:bg-gray-50 rounded-md cursor-pointer">
                    <p className="text-sm font-medium text-gray-900">Mid-term Exam Schedule Published</p>
                    <p className="text-xs text-gray-500">2 hours ago</p>
                 </div>
                 <div className="p-2 hover:bg-gray-50 rounded-md cursor-pointer">
                    <p className="text-sm font-medium text-gray-900">Course Drop Application Approved</p>
                    <p className="text-xs text-gray-500">Yesterday</p>
                 </div>
              </div>
           </DropdownMenuContent>
        </DropdownMenu>

        {/* User Profile */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-10 w-10 rounded-full ml-1 md:ml-2 p-0 ring-offset-2 hover:ring-2 ring-gray-200 transition-all">
              <Avatar className="h-9 w-9">
                <AvatarImage src={user?.avatarUrl} alt={user?.name} />
                <AvatarFallback>{user?.name?.charAt(0)}</AvatarFallback>
              </Avatar>
              {/* Online Status Dot */}
              <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 ring-2 ring-white"></span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">{user?.name}</p>
                <p className="text-xs leading-none text-muted-foreground">{user?.email}</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link to="/profile" className="cursor-pointer">Profile Settings</Link>
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer" onClick={() => toast.info("Change password modal")}>
              Change Password
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-red-600 cursor-pointer focus:text-red-600" onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <CommandDialog open={openSearch} onOpenChange={setOpenSearch}>
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Pages">
            <CommandItem onSelect={() => runCommand(() => navigate('/'))}>
              <LayoutDashboard className="mr-2 h-4 w-4" />
              <span>Dashboard</span>
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => navigate('/profile'))}>
              <User className="mr-2 h-4 w-4" />
              <span>Profile</span>
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => navigate('/academics/schedule'))}>
              <Calendar className="mr-2 h-4 w-4" />
              <span>Schedule</span>
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => navigate('/academics/grades'))}>
              <GraduationCap className="mr-2 h-4 w-4" />
              <span>Grades</span>
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => navigate('/finance'))}>
              <CreditCard className="mr-2 h-4 w-4" />
              <span>Finance</span>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Academics">
            <CommandItem onSelect={() => runCommand(() => navigate('/academics/curriculum'))}>
              <BookOpen className="mr-2 h-4 w-4" />
              <span>Curriculum</span>
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => navigate('/academics/admit-card'))}>
              <FileText className="mr-2 h-4 w-4" />
              <span>Admit Card</span>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Tools">
            <CommandItem onSelect={() => runCommand(() => navigate('/other/wifi'))}>
              <Wifi className="mr-2 h-4 w-4" />
              <span>WiFi Access</span>
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => navigate('/other/mail'))}>
              <Mail className="mr-2 h-4 w-4" />
              <span>University Mail</span>
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => navigate('/profile'))}>
              <Settings className="mr-2 h-4 w-4" />
              <span>Settings</span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </header>
  );
}
