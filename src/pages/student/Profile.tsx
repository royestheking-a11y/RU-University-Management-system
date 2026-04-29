import React, { useState } from 'react';
import { db } from '../../services/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { 
  User, 
  Phone, 
  Users, 
  Home, 
  GraduationCap, 
  BookOpen, 
  ClipboardCheck, 
  Award, 
  Medal, 
  Baby, 
  Smartphone, 
  Languages, 
  FileText, 
  Banknote, 
  Settings,
  Edit2,
  Save,
  X,
  Plus
} from 'lucide-react';
import { cn } from '../../components/ui/utils';
import { toast } from 'sonner';

// --- Types & Initial Data ---

type SectionId = 
  | 'basic' | 'contact' | 'parents' | 'address' | 'education' 
  | 'publication' | 'test' | 'training' | 'qualification' 
  | 'spouse' | 'child' | 'emergency' | 'language';

const MENU_ITEMS: { id: SectionId; label: string; icon: React.ElementType }[] = [
  { id: 'basic', label: 'Basic Information', icon: User },
  { id: 'contact', label: 'Contact', icon: Phone },
  { id: 'parents', label: 'Parents', icon: Users },
  { id: 'address', label: 'Address', icon: Home },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'publication', label: 'Publication', icon: BookOpen },
  { id: 'test', label: 'Standardized Test', icon: ClipboardCheck },
  { id: 'training', label: 'Training', icon: Award },
  { id: 'qualification', label: 'Qualification', icon: Medal },
  { id: 'spouse', label: 'Spouse', icon: User },
  { id: 'child', label: 'Child', icon: Baby },
  { id: 'emergency', label: 'Emergency Person', icon: Smartphone },
  { id: 'language', label: 'Language', icon: Languages },
];

const QUICK_LINKS = [
  { label: 'Admit Card (Mid Exam)', icon: FileText },
  { label: 'Admit Card (Final Exam)', icon: FileText },
  { label: 'Download Money Receipt', icon: Banknote },
  { label: 'Academic Information', icon: GraduationCap },
  { label: 'Reference Information', icon: User },
];

// --- Main Component ---

export function Profile() {
  const [activeTab, setActiveTab] = useState<SectionId>('basic');
  const [isEditing, setIsEditing] = useState(false);
  
  const currentUser = db.getCurrentUser();
  const STUDENT_PROFILE = {
    name: currentUser.name,
    code: currentUser.studentId || "2023200010063",
    id: currentUser.id,
    program: currentUser.program || "BSc in CSE (Diploma Students), Batch # 18",
    campus: "On campus # 12037",
    image: currentUser.avatarUrl
  };

  // State for all sections
  const [data, setData] = useState({
    basic: {
      fullName: currentUser.name,
      gender: "Male",
      religion: "Islam",
      bloodGroup: "O Positive",
      dob: "12 September 2000",
      maritalStatus: "Single",
      nationality: "Bangladeshi"
    },
    contact: {
      phone: "+880 1632 261081",
      email: currentUser.email,
      facebook: "facebook.com/mizanur",
      linkedin: "linkedin.com/in/mizanur",
      website: "mizanur.dev"
    },
    parents: {
      fatherName: "Md. Abdul Jalil",
      fatherPhone: "+880 1711 000000",
      fatherOccupation: "Businessman",
      motherName: "Mst. Tania Sultana",
      motherPhone: "+880 1711 111111",
      motherOccupation: "Homemaker"
    },
    address: {
      present: "House #12, Road #4, Sector #10, Uttara, Dhaka-1230",
      permanent: "Village: Rasulpur, PO: Rasulpur, PS: Kotwali, Dist: Dinajpur"
    },
    education: [
      { degree: "SSC", institute: "Dinajpur Zilla School", year: "2016", result: "5.00" },
      { degree: "Diploma in Engineering", institute: "Dinajpur Polytechnic Institute", year: "2020", result: "3.85" }
    ],
    publication: [
      { title: "AI in Agriculture", journal: "International Journal of CSE", year: "2023" }
    ],
    test: {
      ielts: "Listening: 7.0, Reading: 6.5, Writing: 6.0, Speaking: 6.5 (Overall: 6.5)",
      gre: "Not Taken"
    },
    training: [
      { title: "Web Development with React", institute: "Udemy", year: "2022", duration: "40 Hours" }
    ],
    qualification: {
      skills: "JavaScript, React, Node.js, Python, Java",
      experience: "2 Years as Junior Developer"
    },
    spouse: {
      name: "N/A",
      occupation: "N/A"
    },
    child: {
      count: "0",
      details: "N/A"
    },
    emergency: {
      name: "Md. Abdul Jalil",
      relation: "Father",
      phone: "+880 1711 000000",
      address: "Dinajpur"
    },
    language: {
      motherTongue: "Bengali",
      secondLanguage: "English (Fluent)",
      others: "Hindi (Conversational)"
    }
  });

  // Generic Change Handler
  const handleChange = (section: SectionId, field: string, value: string) => {
    setData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handleSave = () => {
    setIsEditing(false);
    toast.success("Profile updated successfully!");
  };

  const handleCancel = () => {
    setIsEditing(false);
    toast.info("Changes discarded.");
    // In a real app, you would reset data to original state here
  };

  const renderSectionContent = () => {
    const activeData = data[activeTab];

    // Generic Field Renderers
    const renderField = (label: string, fieldKey: string, value: string) => (
       <div className="grid grid-cols-1 md:grid-cols-3 py-4 border-b border-gray-50 last:border-0 items-center">
          <span className="font-bold text-gray-700">{label}</span>
          {isEditing ? (
            <div className="md:col-span-2">
               <Input 
                 value={value} 
                 onChange={(e) => handleChange(activeTab, fieldKey, e.target.value)}
                 className="h-9"
               />
            </div>
          ) : (
            <span className="md:col-span-2 text-gray-600 font-medium">{value}</span>
          )}
       </div>
    );

    const renderHeader = (title: string, icon: React.ElementType) => (
       <div className="bg-[#800000]/5 px-6 py-4 border-b border-[#800000]/5 flex justify-between items-center">
          <h3 className="text-[#800000] font-bold flex items-center gap-2">
             {React.createElement(icon, { className: "h-5 w-5" })} {title}
          </h3>
          <div className="flex gap-2">
             {isEditing ? (
               <>
                 <Button size="sm" variant="ghost" onClick={handleCancel} className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50">
                    <X className="h-4 w-4" />
                 </Button>
                 <Button size="sm" onClick={handleSave} className="h-8 px-3 bg-[#800000] hover:bg-[#600000] text-white gap-2">
                    <Save className="h-3 w-3" /> Save
                 </Button>
               </>
             ) : (
               <Button size="sm" variant="ghost" onClick={() => setIsEditing(true)} className="h-8 px-3 text-[#800000] hover:bg-[#800000]/5 hover:text-[#600000] gap-2">
                  <Edit2 className="h-3 w-3" /> Edit
               </Button>
             )}
          </div>
       </div>
    );

    switch(activeTab) {
      case 'basic':
        return (
          <Card className="border-none shadow-sm bg-white overflow-hidden">
             {renderHeader("Basic Information", User)}
             <CardContent className="p-8 space-y-0">
                {renderField("Full Name", "fullName", data.basic.fullName)}
                {renderField("Gender", "gender", data.basic.gender)}
                {renderField("Religion", "religion", data.basic.religion)}
                {renderField("Blood Group", "bloodGroup", data.basic.bloodGroup)}
                {renderField("Date of Birth", "dob", data.basic.dob)}
                {renderField("Marital Status", "maritalStatus", data.basic.maritalStatus)}
                {renderField("Nationality", "nationality", data.basic.nationality)}
             </CardContent>
          </Card>
        );
      case 'contact':
        return (
          <Card className="border-none shadow-sm bg-white overflow-hidden">
             {renderHeader("Contact Information", Phone)}
             <CardContent className="p-8 space-y-0">
                {renderField("Phone Number", "phone", data.contact.phone)}
                {renderField("Email Address", "email", data.contact.email)}
                {renderField("Facebook", "facebook", data.contact.facebook)}
                {renderField("LinkedIn", "linkedin", data.contact.linkedin)}
                {renderField("Website", "website", data.contact.website)}
             </CardContent>
          </Card>
        );
      case 'parents':
        return (
          <Card className="border-none shadow-sm bg-white overflow-hidden">
             {renderHeader("Parents Information", Users)}
             <CardContent className="p-8 space-y-0">
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-4 border-b pb-2">Father's Info</h4>
                  {renderField("Father's Name", "fatherName", data.parents.fatherName)}
                  {renderField("Contact No", "fatherPhone", data.parents.fatherPhone)}
                  {renderField("Occupation", "fatherOccupation", data.parents.fatherOccupation)}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-4 border-b pb-2">Mother's Info</h4>
                  {renderField("Mother's Name", "motherName", data.parents.motherName)}
                  {renderField("Contact No", "motherPhone", data.parents.motherPhone)}
                  {renderField("Occupation", "motherOccupation", data.parents.motherOccupation)}
                </div>
             </CardContent>
          </Card>
        );
      case 'address':
        return (
           <Card className="border-none shadow-sm bg-white overflow-hidden">
             {renderHeader("Address Details", Home)}
             <CardContent className="p-8 space-y-4">
                <div className="space-y-2">
                   <Label className="font-bold text-gray-700">Present Address</Label>
                   {isEditing ? (
                     <Textarea 
                       value={data.address.present} 
                       onChange={(e) => handleChange('address', 'present', e.target.value)}
                       className="min-h-[100px]"
                     />
                   ) : (
                     <p className="p-4 bg-gray-50 rounded-md text-gray-700">{data.address.present}</p>
                   )}
                </div>
                <div className="space-y-2">
                   <Label className="font-bold text-gray-700">Permanent Address</Label>
                   {isEditing ? (
                     <Textarea 
                       value={data.address.permanent} 
                       onChange={(e) => handleChange('address', 'permanent', e.target.value)}
                       className="min-h-[100px]"
                     />
                   ) : (
                     <p className="p-4 bg-gray-50 rounded-md text-gray-700">{data.address.permanent}</p>
                   )}
                </div>
             </CardContent>
           </Card>
        );
      case 'education':
        return (
          <Card className="border-none shadow-sm bg-white overflow-hidden">
             {renderHeader("Education History", GraduationCap)}
             <CardContent className="p-8">
                {data.education.map((edu, idx) => (
                  <div key={idx} className="mb-6 last:mb-0 border p-4 rounded-lg bg-gray-50/50">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                           <span className="text-xs text-gray-500 uppercase font-bold">Degree</span>
                           <p className="font-bold text-gray-800">{edu.degree}</p>
                        </div>
                        <div>
                           <span className="text-xs text-gray-500 uppercase font-bold">Institute</span>
                           <p className="text-gray-700">{edu.institute}</p>
                        </div>
                        <div>
                           <span className="text-xs text-gray-500 uppercase font-bold">Year</span>
                           <p className="text-gray-700">{edu.year}</p>
                        </div>
                        <div>
                           <span className="text-xs text-gray-500 uppercase font-bold">Result/GPA</span>
                           <p className="font-bold text-[#800000]">{edu.result}</p>
                        </div>
                     </div>
                  </div>
                ))}
                {isEditing && (
                  <Button variant="outline" className="w-full border-dashed border-2">
                    <Plus className="mr-2 h-4 w-4" /> Add Education
                  </Button>
                )}
             </CardContent>
          </Card>
        );
      case 'publication':
        return (
           <Card className="border-none shadow-sm bg-white overflow-hidden">
             {renderHeader("Publications", BookOpen)}
             <CardContent className="p-8">
                {data.publication.length > 0 ? data.publication.map((pub, idx) => (
                   <div key={idx} className="mb-4 last:mb-0 border-l-4 border-[#800000] pl-4 py-1">
                      <h4 className="font-bold text-gray-800">{pub.title}</h4>
                      <p className="text-sm text-gray-600">{pub.journal}, {pub.year}</p>
                   </div>
                )) : (
                  <p className="text-gray-500 italic">No publications added yet.</p>
                )}
                {isEditing && (
                  <Button variant="outline" className="w-full mt-4 border-dashed border-2">
                    <Plus className="mr-2 h-4 w-4" /> Add Publication
                  </Button>
                )}
             </CardContent>
           </Card>
        );
      // ... For brevity, generic render for others using JSON stringify style or specific fields
      // Implementing other simple sections using generic fields
      case 'emergency':
         return (
          <Card className="border-none shadow-sm bg-white overflow-hidden">
             {renderHeader("Emergency Contact", Smartphone)}
             <CardContent className="p-8 space-y-0">
                {renderField("Contact Name", "name", data.emergency.name)}
                {renderField("Relation", "relation", data.emergency.relation)}
                {renderField("Phone", "phone", data.emergency.phone)}
                {renderField("Address", "address", data.emergency.address)}
             </CardContent>
          </Card>
         );
      case 'language':
         return (
          <Card className="border-none shadow-sm bg-white overflow-hidden">
             {renderHeader("Language Proficiency", Languages)}
             <CardContent className="p-8 space-y-0">
                {renderField("Mother Tongue", "motherTongue", data.language.motherTongue)}
                {renderField("Second Language", "secondLanguage", data.language.secondLanguage)}
                {renderField("Other Languages", "others", data.language.others)}
             </CardContent>
          </Card>
         );
      default:
        // Default render for simple sections or placeholders
        return (
           <Card className="border-none shadow-sm bg-white overflow-hidden">
             {renderHeader(MENU_ITEMS.find(i => i.id === activeTab)?.label || "Section", Settings)}
             <CardContent className="p-8 text-center text-gray-500 py-12">
                <p>Content for {MENU_ITEMS.find(i => i.id === activeTab)?.label} will be available soon.</p>
                {isEditing && <Input placeholder="Add details..." className="mt-4" />}
             </CardContent>
           </Card>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/50 w-full space-y-6">
       {/* Top Navigation Tab */}
       <div className="bg-white rounded-xl shadow-sm border border-gray-100 px-6 py-0 mb-6 flex items-center justify-between">
          <div className="flex items-center">
             <button className="px-6 py-4 text-sm font-bold text-[#800000] border-b-2 border-[#800000]">
                About
             </button>
          </div>
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: Profile Card & Navigation */}
          <div className="lg:col-span-3 space-y-6">
             <Card className="border-none shadow-sm overflow-hidden bg-white">
                <CardContent className="p-0">
                   <div className="flex flex-col items-center p-8 pb-6 text-center">
                      <div className="h-28 w-28 rounded-full border-4 border-[#800000]/10 p-1 mb-4">
                         <Avatar className="h-full w-full">
                            <AvatarImage src={STUDENT_PROFILE.image} alt={STUDENT_PROFILE.name} className="object-cover" />
                            <AvatarFallback>MR</AvatarFallback>
                         </Avatar>
                      </div>
                      <h2 className="text-lg font-bold text-gray-900">{STUDENT_PROFILE.name}</h2>
                      <p className="text-sm font-semibold text-[#800000] mt-1">{STUDENT_PROFILE.code}</p>
                      
                      <div className="mt-2 space-y-1">
                        <p className="text-xs text-gray-500 font-medium">ID # {STUDENT_PROFILE.id}</p>
                        <p className="text-[10px] text-gray-500 leading-tight px-4">{STUDENT_PROFILE.program}</p>
                        <p className="text-[10px] text-gray-400 mt-1">{STUDENT_PROFILE.campus}</p>
                      </div>
                   </div>

                   <div className="flex flex-col w-full pb-4">
                      {MENU_ITEMS.map((item) => {
                        const isActive = activeTab === item.id;
                        return (
                          <button
                            key={item.id}
                            onClick={() => {
                              setActiveTab(item.id);
                              setIsEditing(false); // Reset edit mode on tab switch
                            }}
                            className={cn(
                              "flex items-center gap-3 px-6 py-3 text-sm font-medium transition-colors border-l-4 w-full text-left",
                              isActive 
                                ? "bg-[#800000]/5 text-[#800000] border-[#800000]" 
                                : "bg-white text-gray-600 border-transparent hover:bg-gray-50 hover:text-gray-900"
                            )}
                          >
                            <item.icon className={cn("h-4 w-4", isActive ? "text-[#800000]" : "text-gray-400")} />
                            {item.label}
                          </button>
                        );
                      })}
                   </div>
                </CardContent>
             </Card>
          </div>

          {/* Middle Column: Details Content */}
          <div className="lg:col-span-6 space-y-6">
             {renderSectionContent()}
          </div>

          {/* Right Column: Quick Links */}
          <div className="lg:col-span-3 space-y-4">
             <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                {QUICK_LINKS.map((link, idx) => (
                   <button 
                     key={idx}
                     className="w-full flex items-center gap-3 px-5 py-4 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors border-b last:border-0 border-gray-100 text-left"
                   >
                     <div className="p-1.5 rounded bg-gray-100 text-gray-500">
                        <link.icon className="h-4 w-4" />
                     </div>
                     {link.label}
                   </button>
                ))}
             </div>
          </div>
       </div>
    </div>
  );
}