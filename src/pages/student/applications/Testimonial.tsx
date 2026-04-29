import React, { useState } from 'react';
import { 
  Check, 
  ChevronRight, 
  Phone, 
  Mail, 
  AlertCircle,
  CheckCircle2
} from 'lucide-react';
import { Card, CardContent } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Checkbox } from '../../../components/ui/checkbox';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { cn } from '../../../components/ui/utils';
import studentProfileImg from 'figma:asset/c21e32751fd282030c111dfa3baf74b0de317248.png';
import { toast } from 'sonner';

export function Testimonial() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [formData, setFormData] = useState({
    localPhone: '',
    otherPhone: '',
    email: '',
    bloodGroup: ''
  });

  const studentInfo = {
    name: "Md. Mizanur Rahman",
    code: "2023200010063",
    program: "BSc in CSE (Diploma Students), Batch # 18",
    fee: "300"
  };

  const steps = [
    { id: 1, title: "Preview & Start" },
    { id: 2, title: "Personal Information" },
    { id: 3, title: "Confirmation" }
  ];

  const handleNext = () => {
    if (currentStep === 1 && !isConfirmed) {
      toast.error("Please confirm the information is correct.");
      return;
    }
    if (currentStep === 2) {
      if (!formData.localPhone || !formData.email || !formData.bloodGroup) {
        toast.error("Please fill in all required fields.");
        return;
      }
    }
    setCurrentStep(prev => Math.min(prev + 1, 3));
    window.scrollTo(0, 0);
  };

  const handleBack = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
    window.scrollTo(0, 0);
  };

  return (
    <div className="flex flex-col items-center w-full max-w-5xl mx-auto py-8 px-4">
      <h1 className="text-3xl md:text-4xl font-extrabold text-[#1e293b] mb-10 tracking-tight">
        Application for Testimonial
      </h1>

      <Card className="w-full border-none shadow-xl overflow-hidden bg-white rounded-xl mb-8">
        {/* Header Profile Section */}
        <div className="p-6 md:p-8 flex flex-col md:flex-row items-center justify-between border-b border-gray-50 bg-white relative">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            <div className="h-20 w-20 md:h-24 md:w-24 rounded-full overflow-hidden border-4 border-gray-100 shadow-sm shrink-0">
               <img 
                 src={studentProfileImg} 
                 alt={studentInfo.name} 
                 className="h-full w-full object-cover" 
               />
            </div>
            <div className="space-y-1 text-center md:text-left pt-1">
              <h2 className="text-2xl font-bold text-[#1e293b]">{studentInfo.name}</h2>
              <p className="text-[#64748b] font-medium text-sm">Code: {studentInfo.code}</p>
              <p className="text-[#94a3b8] font-medium text-sm">{studentInfo.program}</p>
            </div>
          </div>
          
          <div className="mt-6 md:mt-0 flex flex-col items-center md:items-end">
             <div className="text-right">
                <span className="text-2xl font-bold text-[#1e293b]">৳ {studentInfo.fee}</span>
                <p className="text-xs text-[#64748b] font-medium text-right">Application<br/>Fee</p>
             </div>
          </div>
        </div>

        {/* Stepper */}
        <div className="bg-gray-50/50 py-8 px-4 md:px-16 border-b border-gray-100">
           <div className="flex items-center justify-between relative">
              {/* Progress Line Background */}
              <div className="absolute left-0 right-0 top-1/2 h-[2px] bg-gray-200 -z-10 mx-12 md:mx-20" />
              
              {/* Active Progress Line */}
              <div 
                className="absolute left-0 top-1/2 h-[2px] bg-[#8b5cf6] -z-10 mx-12 md:mx-20 transition-all duration-500 ease-in-out" 
                style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 80}%` }}
              />

              {steps.map((step) => (
                <div key={step.id} className="flex flex-col items-center gap-2 bg-white px-2 z-10">
                   <div 
                     className={cn(
                       "h-8 w-8 md:h-10 md:w-10 rounded-full flex items-center justify-center text-sm md:text-base font-bold transition-colors duration-300",
                       currentStep >= step.id 
                         ? "bg-[#8b5cf6] text-white shadow-md ring-4 ring-[#8b5cf6]/10" 
                         : "bg-gray-200 text-gray-500"
                     )}
                   >
                     {currentStep > step.id ? <Check className="h-5 w-5" /> : step.id}
                   </div>
                   <span className={cn(
                     "text-xs md:text-sm font-semibold whitespace-nowrap transition-colors duration-300",
                     currentStep >= step.id ? "text-[#1e293b]" : "text-gray-400"
                   )}>
                     {step.title}
                   </span>
                </div>
              ))}
           </div>
        </div>

        {/* Step Content */}
        <div className="p-6 md:p-10 bg-white min-h-[400px]">
           {currentStep === 1 && (
             <StepOne isConfirmed={isConfirmed} setIsConfirmed={setIsConfirmed} />
           )}
           {currentStep === 2 && (
             <StepTwo formData={formData} setFormData={setFormData} />
           )}
           {currentStep === 3 && (
             <StepThree formData={formData} studentInfo={studentInfo} />
           )}
        </div>

        {/* Footer Actions */}
        <div className="bg-gray-50 p-6 md:px-10 border-t border-gray-100 flex justify-end gap-4">
           {currentStep > 1 && currentStep < 3 && (
             <Button variant="outline" onClick={handleBack} className="min-w-[100px]">
               Back
             </Button>
           )}
           
           {currentStep < 3 ? (
             <Button 
               onClick={handleNext} 
               className="bg-[#d1d5db] hover:bg-[#9ca3af] text-gray-700 min-w-[120px] data-[active=true]:bg-[#1e293b] data-[active=true]:text-white data-[active=true]:hover:bg-[#0f172a]"
               data-active={currentStep === 1 ? isConfirmed : (formData.localPhone && formData.email && formData.bloodGroup)}
               disabled={currentStep === 1 && !isConfirmed}
             >
               Next
             </Button>
           ) : (
             <div className="flex gap-4">
               <Button variant="outline" onClick={handleBack}>Edit Info</Button>
               <Button className="bg-[#1e293b] hover:bg-[#0f172a] min-w-[140px]" onClick={() => toast.success("Application Submitted Successfully!")}>
                 Submit Application
               </Button>
             </div>
           )}
        </div>
      </Card>
    </div>
  );
}

function StepOne({ isConfirmed, setIsConfirmed }: { isConfirmed: boolean, setIsConfirmed: (v: boolean) => void }) {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="border border-gray-100 rounded-lg p-6 md:p-8 space-y-6">
        <h3 className="text-lg font-bold text-[#1e293b] mb-4">Basic Information</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
           <div>
             <label className="text-xs text-gray-500 uppercase tracking-wide font-semibold">Student Name</label>
             <p className="text-[#1e293b] font-bold text-base mt-1">Md. Mizanur Rahman</p>
           </div>
           <div>
             <label className="text-xs text-gray-500 uppercase tracking-wide font-semibold">Father's Name</label>
             <p className="text-[#1e293b] font-bold text-base mt-1">MD. Abdul Jalil</p>
           </div>
           <div>
             <label className="text-xs text-gray-500 uppercase tracking-wide font-semibold">Mother's Name</label>
             <p className="text-[#1e293b] font-bold text-base mt-1">MST. Tania Sultana</p>
           </div>
           <div>
             <label className="text-xs text-gray-500 uppercase tracking-wide font-semibold">Date of Birth</label>
             <p className="text-[#1e293b] font-bold text-base mt-1">12 September 2000</p>
           </div>
           <div>
             <label className="text-xs text-gray-500 uppercase tracking-wide font-semibold">Gender</label>
             <p className="text-[#1e293b] font-bold text-base mt-1">Male</p>
           </div>
        </div>
      </div>

      <div className="bg-[#fffbeb] border border-[#fcd34d] rounded-lg p-6 md:p-8 space-y-4">
         <p className="text-[#1e293b] font-medium">Please review the information above carefully.</p>
         <p className="text-[#1e293b] text-sm">
           <span className="font-bold">If all the information is correct, please check the box below to confirm.</span> If you find any mistake, please contact the <span className="text-red-600 font-bold cursor-pointer hover:underline">Admissions Office</span> to update your information.
         </p>

         <div className="border-2 border-dashed border-[#e5e7eb] bg-white rounded-lg p-6 mt-4">
            <h4 className="font-bold text-[#1e293b] mb-3 text-sm">Contact Admissions Office:</h4>
            <ul className="space-y-2 text-sm text-[#1e293b]">
               <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-[#1e293b] rounded-full"></span> Telephone: +8802226603610-7</li>
               <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-[#1e293b] rounded-full"></span> Cell (WhatsApp): +8801632261081</li>
               <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-[#1e293b] rounded-full"></span> E-mail: <a href="mailto:admission@seu.edu.bd" className="text-blue-600 hover:underline">admission@seu.edu.bd</a></li>
            </ul>
         </div>
      </div>

      <div className="flex items-center space-x-3 pt-2">
        <Checkbox 
          id="confirm" 
          checked={isConfirmed}
          onCheckedChange={(c) => setIsConfirmed(c as boolean)}
          className="h-5 w-5 border-gray-400 data-[state=checked]:bg-[#1e293b] data-[state=checked]:border-[#1e293b]"
        />
        <label
          htmlFor="confirm"
          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-[#1e293b]"
        >
          I have reviewed and confirmed that the information above is correct.
        </label>
      </div>
    </div>
  );
}

function StepTwo({ formData, setFormData }: { formData: any, setFormData: any }) {
  const handleChange = (field: string, value: string) => {
    setFormData((prev: any) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
       <div className="border border-gray-100 rounded-lg p-6 md:p-8 space-y-6">
          <h3 className="text-lg font-bold text-[#1e293b] mb-4">Contact Information</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <div className="space-y-2">
                <Label className="text-sm font-semibold text-gray-700">Student Contact (local) *</Label>
                <div className="flex">
                   <div className="flex items-center px-3 border border-r-0 border-gray-200 bg-gray-50 rounded-l-md text-sm text-gray-500">
                      <span className="mr-2">🇧🇩</span> +880
                   </div>
                   <Input 
                     className="rounded-l-none border-l-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-blue-500" 
                     placeholder="1XXXXXXXXX"
                     value={formData.localPhone}
                     onChange={(e) => handleChange('localPhone', e.target.value)}
                   />
                </div>
             </div>

             <div className="space-y-2">
                <Label className="text-sm font-semibold text-gray-700">Student Contact (other)</Label>
                <div className="flex">
                   <div className="flex items-center px-3 border border-r-0 border-gray-200 bg-gray-50 rounded-l-md text-sm text-gray-500">
                      <span className="mr-2">🇧🇩</span> +880
                   </div>
                   <Input 
                     className="rounded-l-none border-l-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-blue-500"
                     placeholder="1XXXXXXXXX"
                     value={formData.otherPhone}
                     onChange={(e) => handleChange('otherPhone', e.target.value)}
                   />
                </div>
             </div>

             <div className="space-y-2 md:col-span-2">
                <Label className="text-sm font-semibold text-gray-700">Personal Email *</Label>
                <Input 
                  placeholder="example@gmail.com" 
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                />
             </div>
          </div>
       </div>

       <div className="border border-gray-100 rounded-lg p-6 md:p-8 space-y-6">
          <h3 className="text-lg font-bold text-[#1e293b] mb-4">Blood Group</h3>
          <Select value={formData.bloodGroup} onValueChange={(v) => handleChange('bloodGroup', v)}>
             <SelectTrigger className="w-full">
                <SelectValue placeholder="Select Blood Group" />
             </SelectTrigger>
             <SelectContent>
                <SelectItem value="A+">A+</SelectItem>
                <SelectItem value="A-">A-</SelectItem>
                <SelectItem value="B+">B+</SelectItem>
                <SelectItem value="B-">B-</SelectItem>
                <SelectItem value="AB+">AB+</SelectItem>
                <SelectItem value="AB-">AB-</SelectItem>
                <SelectItem value="O+">O+</SelectItem>
                <SelectItem value="O-">O-</SelectItem>
             </SelectContent>
          </Select>
       </div>
    </div>
  );
}

function StepThree({ formData, studentInfo }: { formData: any, studentInfo: any }) {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="flex flex-col items-center justify-center py-8 text-center space-y-4">
        <div className="h-16 w-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-2">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="text-2xl font-bold text-[#1e293b]">Ready to Submit</h3>
        <p className="text-gray-500 max-w-md">
          Please review your details one last time. By clicking submit, you agree to pay the application fee of <span className="font-bold text-[#1e293b]">৳ {studentInfo.fee}</span>.
        </p>
      </div>

      <div className="bg-gray-50 rounded-xl p-8 max-w-2xl mx-auto space-y-6">
         <div>
            <h4 className="font-bold text-[#1e293b] border-b border-gray-200 pb-2 mb-4">Contact Details</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
               <div>
                  <span className="text-gray-500 block">Phone (Local)</span>
                  <span className="font-medium text-[#1e293b]">+880 {formData.localPhone}</span>
               </div>
               <div>
                  <span className="text-gray-500 block">Phone (Other)</span>
                  <span className="font-medium text-[#1e293b]">{formData.otherPhone ? `+880 ${formData.otherPhone}` : 'N/A'}</span>
               </div>
               <div className="col-span-2">
                  <span className="text-gray-500 block">Email</span>
                  <span className="font-medium text-[#1e293b]">{formData.email}</span>
               </div>
            </div>
         </div>

         <div>
            <h4 className="font-bold text-[#1e293b] border-b border-gray-200 pb-2 mb-4">Personal Details</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
               <div>
                  <span className="text-gray-500 block">Blood Group</span>
                  <span className="font-medium text-[#1e293b]">{formData.bloodGroup}</span>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
