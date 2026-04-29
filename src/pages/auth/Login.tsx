import { useState } from 'react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Checkbox } from '../../components/ui/checkbox';
import { db } from '../../services/mockData';
import { toast } from 'sonner';
import { GraduationCap, Loader2, Eye, EyeOff, HelpCircle, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));

    const users = db.getUsers();
    // Simple check - in real app would verify password
    const user = users.find(u => u.email === email);

    if (user) {
        login(user.id);
        toast.success(`Welcome back, ${user.name}`);
    } else {
        // Mock credentials check for demo
        if ((email === 'student' || email === 'student@rizqara.edu.bd') && password === '123') {
             login('user-1'); 
             toast.success("Welcome back, Rizwan Ahmed");
        } else if ((email === 'instructor' || email === 'instructor@rizqara.edu.bd') && password === '123') {
             login('user-2');
             toast.success("Welcome back, Dr. Sarah Karim");
        } else if ((email === 'admin' || email === 'admin@rizqara.edu.bd') && password === '123') {
             login('user-3');
             toast.success("Welcome back, Admin");
        } else {
            toast.error("Invalid credentials");
        }
    }
    setIsLoading(false);
  };

  const fillCredentials = (role: 'student' | 'instructor' | 'admin') => {
    if (role === 'student') {
        setEmail('student@rizqara.edu.bd');
        setPassword('123');
    } else if (role === 'instructor') {
        setEmail('instructor@rizqara.edu.bd');
        setPassword('123');
    } else if (role === 'admin') {
        setEmail('admin@rizqara.edu.bd');
        setPassword('123');
    }
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-[#F1F5F9] p-4 font-sans">
      <div className="flex w-full max-w-[1000px] h-[600px] bg-white rounded-3xl shadow-2xl overflow-hidden">
        
        {/* Left Panel - Dark Design */}
        <div className="hidden md:flex md:w-1/2 bg-[#1A1F2C] text-white flex-col relative p-12 justify-between">
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
                <div className="grid grid-cols-6 gap-2 p-6">
                    {[...Array(36)].map((_, i) => (
                        <div key={i} className="w-1 h-1 bg-white rounded-full"></div>
                    ))}
                </div>
            </div>
            
            <div className="absolute bottom-0 right-0 w-full h-full bg-gradient-to-t from-[#0f1219] to-transparent opacity-50 pointer-events-none"></div>
            
            {/* Content */}
            <div className="relative z-10 mt-16">
                <h1 className="text-4xl font-bold leading-tight mb-6">
                    Welcome to <br />
                    <span className="text-white">RU UMS</span>
                </h1>
                <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-sm">
                    UMS assists all the members of RizQara University to do a variety of academic and co-curricular tasks with well-designed dashboards packed with gorgeous and in-depth modules. Making this university paperless is our key objective. Enjoy your journey with RizQara University.
                </p>

                <div className="flex items-center gap-4">
                    <div className="flex -space-x-3">
                         {[1, 2, 3, 4].map((i) => (
                             <div key={i} className="w-9 h-9 rounded-full border-2 border-[#1A1F2C] overflow-hidden bg-gray-700">
                                 <img 
                                    src={`https://i.pravatar.cc/100?img=${i + 10}`} 
                                    alt="Student" 
                                    className="w-full h-full object-cover"
                                 />
                             </div>
                         ))}
                    </div>
                    <span className="text-xs text-gray-400 font-medium">More than 15k students joined us, it's your turn</span>
                </div>
            </div>

            <div className="relative z-10">
                <p className="text-[10px] text-gray-500 flex items-center gap-1">
                    Made with <Heart className="h-2.5 w-2.5 text-pink-500 fill-pink-500" /> by ISDT, RU
                </p>
            </div>
        </div>

        {/* Right Panel - Login Form */}
        <div className="w-full md:w-1/2 bg-white p-8 md:p-12 flex flex-col justify-center items-center relative">
            
            <div className="w-full max-w-xs space-y-6">
                <div className="text-center space-y-2">
                    <div className="mx-auto w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center border-4 border-yellow-100 shadow-sm mb-4">
                         <GraduationCap className="h-8 w-8 text-[#800000]" />
                    </div>
                    <h2 className="text-2xl font-bold text-[#1A1F2C]">Sign in</h2>
                </div>

                <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-1.5">
                        <Label htmlFor="username" className="text-xs font-semibold text-gray-700">
                            Username/Student Code<span className="text-red-500">*</span>
                        </Label>
                        <Input 
                            id="username" 
                            placeholder="" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="h-10 border-gray-300 focus:border-[#800000] focus:ring-[#800000] rounded-md"
                        />
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="password" className="text-xs font-semibold text-gray-700">
                            Password<span className="text-red-500">*</span>
                        </Label>
                        <div className="relative">
                            <Input 
                                id="password" 
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="h-10 border-gray-300 focus:border-[#800000] focus:ring-[#800000] pr-9 rounded-md"
                            />
                            <button 
                                type="button" 
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                        <div className="flex items-center space-x-2">
                            <Checkbox id="remember" className="data-[state=checked]:bg-[#800000] data-[state=checked]:border-[#800000] w-4 h-4 rounded-[2px]" />
                            <label
                                htmlFor="remember"
                                className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-gray-600"
                            >
                                Remember me
                            </label>
                        </div>
                        <a href="#" className="text-xs font-medium text-blue-600 hover:text-blue-700">
                            Forgot password?
                        </a>
                    </div>

                    <Button 
                        type="submit" 
                        className="w-full h-11 bg-gray-200 hover:bg-[#800000] text-gray-500 hover:text-white font-medium text-sm transition-all duration-200 rounded-full mt-2"
                        disabled={isLoading}
                    >
                        {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Sign in"}
                    </Button>
                </form>

                <div className="space-y-6 pt-2">
                    <Button variant="outline" className="w-full h-11 rounded-full border-gray-200 text-gray-600 hover:bg-gray-50 hover:text-gray-900 gap-2 font-medium text-sm">
                        <HelpCircle className="h-4 w-4" />
                        Important Contact
                    </Button>
                    
                    <div className="border-t border-gray-100 pt-4">
                        <div className="flex justify-center gap-2 mb-2">
                            <button onClick={() => fillCredentials('student')} className="text-[10px] px-2 py-1 bg-gray-50 rounded hover:bg-gray-100 text-gray-500">Student</button>
                            <button onClick={() => fillCredentials('instructor')} className="text-[10px] px-2 py-1 bg-gray-50 rounded hover:bg-gray-100 text-gray-500">Teacher</button>
                            <button onClick={() => fillCredentials('admin')} className="text-[10px] px-2 py-1 bg-gray-50 rounded hover:bg-gray-100 text-gray-500">Admin</button>
                        </div>
                        <p className="text-center text-[10px] text-gray-400">Web App Version: 2.4.41</p>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
