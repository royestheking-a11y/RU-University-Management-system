import React, { useState } from 'react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Textarea } from '../../components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import { Label } from '../../components/ui/label';
import { toast } from 'sonner';
import { Camera, Save } from 'lucide-react';

const INSTRUCTOR_PROFILE = {
  name: "Dr. Sarah Karim",
  id: "INS-2023-001",
  department: "Department of CSE",
  designation: "Associate Professor",
  email: "instructor@rizqara.edu.bd",
  phone: "+880 1700 000000",
  address: "House 12, Road 5, Dhanmondi, Dhaka",
  joiningDate: "Fall 2018",
  image: "https://images.unsplash.com/photo-1574281570877-bd815ebb50a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200",
  bio: "Experienced computer science educator with a focus on artificial intelligence and machine learning. Dedicated to fostering a positive learning environment and mentoring students to achieve their academic goals."
};

export function InstructorProfile() {
  const [profile, setProfile] = useState(INSTRUCTOR_PROFILE);
  const [isEditing, setIsEditing] = useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfile(prev => ({ ...prev, image: reader.result as string }));
        toast.success("Profile photo updated successfully!");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsEditing(false);
    toast.success("Profile updated successfully");
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">My Profile</h1>
        <p className="text-muted-foreground">Manage your personal information and biography.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-[300px_1fr]">
        {/* Profile Card */}
        <Card className="border-t-4 border-t-[#800000]">
          <CardContent className="pt-6 flex flex-col items-center text-center space-y-4">
            <div className="relative group" onClick={() => fileInputRef.current?.click()}>
              <Avatar className="h-32 w-32 border-4 border-[#800000]/10">
                <AvatarImage src={profile.image} />
                <AvatarFallback>SK</AvatarFallback>
              </Avatar>
              <div className="absolute bottom-0 right-0 p-2 bg-[#800000] text-white rounded-full cursor-pointer hover:bg-[#600000] transition-colors shadow-lg">
                <Camera className="h-4 w-4" />
              </div>
              <input 
                 type="file" 
                 ref={fileInputRef} 
                 className="hidden" 
                 accept="image/*"
                 onChange={handleImageUpload}
              />
            </div>
            
            <div>
              <h2 className="text-xl font-bold text-gray-900">{profile.name}</h2>
              <p className="text-sm text-gray-500">{profile.designation}</p>
              <p className="text-sm text-[#800000] font-medium mt-1">{profile.department}</p>
            </div>

            <div className="w-full pt-4 border-t space-y-3 text-sm">
               <div className="flex justify-between">
                 <span className="text-gray-500">Employee ID</span>
                 <span className="font-medium">{profile.id}</span>
               </div>
               <div className="flex justify-between">
                 <span className="text-gray-500">Joined</span>
                 <span className="font-medium">{profile.joiningDate}</span>
               </div>
            </div>
          </CardContent>
        </Card>

        {/* Details Form */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
             <CardTitle>Personal Information</CardTitle>
             <Button 
                variant={isEditing ? "ghost" : "outline"} 
                onClick={() => isEditing ? setIsEditing(false) : setIsEditing(true)}
             >
                {isEditing ? "Cancel" : "Edit Profile"}
             </Button>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                 <div className="space-y-2">
                   <Label>Full Name</Label>
                   <Input 
                      value={profile.name} 
                      disabled={!isEditing} 
                      onChange={(e) => setProfile({...profile, name: e.target.value})}
                   />
                 </div>
                 <div className="space-y-2">
                   <Label>Email Address</Label>
                   <Input 
                      value={profile.email} 
                      disabled={!isEditing} 
                      onChange={(e) => setProfile({...profile, email: e.target.value})}
                   />
                 </div>
                 <div className="space-y-2">
                   <Label>Phone Number</Label>
                   <Input 
                      value={profile.phone} 
                      disabled={!isEditing} 
                      onChange={(e) => setProfile({...profile, phone: e.target.value})}
                   />
                 </div>
                 <div className="space-y-2">
                   <Label>Department</Label>
                   <Input value={profile.department} disabled />
                 </div>
              </div>

              <div className="space-y-2">
                 <Label>Address</Label>
                 <Input 
                    value={profile.address} 
                    disabled={!isEditing} 
                    onChange={(e) => setProfile({...profile, address: e.target.value})}
                 />
              </div>

              <div className="space-y-2">
                 <Label>Professional Bio</Label>
                 <Textarea 
                    value={profile.bio} 
                    disabled={!isEditing} 
                    className="min-h-[100px]"
                    onChange={(e) => setProfile({...profile, bio: e.target.value})}
                 />
              </div>

              {isEditing && (
                 <div className="flex justify-end pt-4">
                   <Button type="submit" className="bg-[#800000] hover:bg-[#600000]">
                      <Save className="mr-2 h-4 w-4" /> Save Changes
                   </Button>
                 </div>
              )}
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
