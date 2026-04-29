import { useState } from 'react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../components/ui/card';
import { Label } from '../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { toast } from 'sonner';
import { GraduationCap, Loader2, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Admission() {
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
    setStep(2);
    toast.success("Application submitted successfully!");
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-gray-50">
      <div className="absolute top-6 left-6 flex items-center gap-2">
         <GraduationCap className="h-8 w-8 text-maroon-800" />
         <span className="text-xl font-bold tracking-tight text-gray-900">RizQara University</span>
      </div>

      <Card className="w-full max-w-2xl border-0 shadow-xl">
        {step === 1 ? (
            <>
                <CardHeader>
                    <CardTitle className="text-2xl">Online Admission Application</CardTitle>
                    <CardDescription>Fill in your details to apply for the upcoming semester.</CardDescription>
                </CardHeader>
                <form onSubmit={handleApply}>
                    <CardContent className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>First Name</Label>
                                <Input required placeholder="e.g. John" />
                            </div>
                            <div className="space-y-2">
                                <Label>Last Name</Label>
                                <Input required placeholder="e.g. Doe" />
                            </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Email</Label>
                                <Input type="email" required placeholder="john@example.com" />
                            </div>
                            <div className="space-y-2">
                                <Label>Phone Number</Label>
                                <Input type="tel" required placeholder="+880..." />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label>Program of Interest</Label>
                            <Select>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select Program" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="cse">B.Sc. in Computer Science & Engineering</SelectItem>
                                    <SelectItem value="eee">B.Sc. in Electrical & Electronic Engineering</SelectItem>
                                    <SelectItem value="bba">Bachelor of Business Administration</SelectItem>
                                    <SelectItem value="law">Bachelor of Laws (LL.B)</SelectItem>
                                    <SelectItem value="eng">B.A. in English</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        
                        <div className="space-y-2">
                            <Label>Previous Education (HSC/A-Levels)</Label>
                            <Input required placeholder="Institute Name & GPA" />
                        </div>
                    </CardContent>
                    <CardFooter className="flex justify-between border-t pt-6">
                        <Link to="/login">
                            <Button variant="ghost">Cancel</Button>
                        </Link>
                        <Button className="bg-maroon-800 hover:bg-maroon-900" type="submit" disabled={isLoading}>
                            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Submit Application
                        </Button>
                    </CardFooter>
                </form>
            </>
        ) : (
            <div className="p-8 text-center space-y-4">
                <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="h-10 w-10 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Application Received!</h2>
                <p className="text-gray-500 max-w-md mx-auto">
                    Your application ID is <span className="font-mono font-bold text-black">APP-2023-8921</span>. 
                    The admission office will review your details and contact you via email within 48 hours.
                </p>
                <div className="pt-4">
                    <Link to="/login">
                        <Button variant="outline">Back to Home</Button>
                    </Link>
                </div>
            </div>
        )}
      </Card>
    </div>
  );
}
