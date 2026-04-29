import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../components/ui/accordion';

export function CodeOfConduct() {
  return (
    <div className="max-w-4xl mx-auto py-8">
      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2 border-b border-gray-100 mb-4">
          <CardTitle className="text-xl font-bold text-gray-900">Terms and Conditions</CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full space-y-2">
            
            <AccordionItem value="item-1" className="border rounded-lg bg-gray-50/50 px-4 data-[state=open]:bg-white">
              <AccordionTrigger className="hover:no-underline py-4 font-semibold text-gray-800">
                Introduction & Privacy
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed pb-4">
                Welcome to the University Network. By accessing our services, you agree to comply with university policies regarding data privacy and information security. We are committed to protecting your personal information in accordance with educational data protection regulations.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="border rounded-lg bg-gray-50/50 px-4 data-[state=open]:bg-white">
              <AccordionTrigger className="hover:no-underline py-4 font-semibold text-gray-800">
                Acceptable Use Policy
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed pb-4">
                Users must utilize university resources for academic and administrative purposes only. Prohibited activities include but are not limited to: unauthorized access, distribution of malware, copyright infringement, and harassment. Violation of this policy may result in disciplinary action.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="border rounded-lg bg-gray-50/50 px-4 data-[state=open]:bg-white">
              <AccordionTrigger className="hover:no-underline py-4 font-semibold text-gray-800">
                Storage Policy & Account Lifecycle
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed pb-4">
                Student accounts are maintained for the duration of enrollment. Upon graduation or withdrawal, accounts may be retained for a grace period before deactivation. Users are responsible for backing up their data. The university reserves the right to manage storage quotas to ensure system stability.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="border rounded-lg bg-gray-50/50 px-4 data-[state=open]:bg-white">
              <AccordionTrigger className="hover:no-underline py-4 font-semibold text-gray-800">
                Abuse, Termination, and Legal
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed pb-4">
                The university reserves the right to suspend or terminate access to any user found in violation of these terms. Illegal activities will be reported to appropriate law enforcement authorities. These terms are governed by the laws applicable to the jurisdiction of the university.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5" className="border rounded-lg bg-gray-50/50 px-4 data-[state=open]:bg-white">
              <AccordionTrigger className="hover:no-underline py-4 font-semibold text-gray-800">
                Acknowledgement
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed pb-4">
                By continuing to use this system, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions.
              </AccordionContent>
            </AccordionItem>

          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
