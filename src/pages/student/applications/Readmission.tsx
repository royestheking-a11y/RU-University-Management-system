import React from 'react';
import { Card } from '../../../components/ui/card';
import studentProfileImg from 'figma:asset/c21e32751fd282030c111dfa3baf74b0de317248.png';

export function Readmission() {
  const studentInfo = {
    name: "Md. Mizanur Rahman",
    code: "2023200010063",
    program: "BSc in CSE (Diploma Students), Batch # 18"
  };

  return (
    <div className="flex flex-col items-center w-full max-w-5xl mx-auto py-8 px-4">
      <h1 className="text-3xl md:text-4xl font-extrabold text-[#1e293b] mb-10 tracking-tight">
        Application for Readmission
      </h1>

      <Card className="w-full border-none shadow-xl overflow-hidden bg-white rounded-xl">
        {/* Profile Section */}
        <div className="p-8 md:p-10 flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8 border-b border-gray-50">
          <div className="h-24 w-24 md:h-28 md:w-28 rounded-full overflow-hidden border-4 border-gray-100 shadow-sm shrink-0">
             <img 
               src={studentProfileImg} 
               alt={studentInfo.name} 
               className="h-full w-full object-cover" 
             />
          </div>
          <div className="space-y-1.5 text-center md:text-left pt-2">
            <h2 className="text-2xl md:text-3xl font-bold text-[#1e293b]">{studentInfo.name}</h2>
            <p className="text-[#64748b] font-medium text-base">Code: {studentInfo.code}</p>
            <p className="text-[#94a3b8] font-medium text-sm md:text-base">{studentInfo.program}</p>
          </div>
        </div>

        {/* Status Section */}
        <div className="bg-[#f1f5f9] p-8 md:p-16 flex justify-center items-center min-h-[250px]">
           <div className="bg-white w-full max-w-4xl py-6 px-8 rounded-lg shadow-sm flex justify-center items-center">
              <p className="text-[#1e293b] font-bold text-lg md:text-xl text-center">
                You don't need to be readmitted.
              </p>
           </div>
        </div>
      </Card>
    </div>
  );
}
