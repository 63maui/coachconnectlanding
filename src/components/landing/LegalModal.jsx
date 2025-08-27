import React from 'react';
import { Button } from "@/components/ui/button";
import { X, Shield, FileText } from 'lucide-react';

const termsContent = `
**Terms of Service**

Last updated: January 2025

**1. Acceptance of Terms**
By accessing and using this service, you accept and agree to be bound by the terms and provision of this agreement.

**2. Use License**
Permission is granted to temporarily download one copy of the materials for personal, non-commercial transitory viewing only.

**3. Disclaimer**
The materials are provided on an 'as is' basis. We make no warranties, expressed or implied, and hereby disclaim all other warranties.

**4. Limitations**
In no event shall our company or its suppliers be liable for any damages arising out of the use or inability to use the materials.

**5. Accuracy of Materials**
The materials may contain technical, typographical, or photographic errors. We do not warrant that any of the materials are accurate, complete, or current.

**6. Links**
We have not reviewed all of the sites linked to our application and are not responsible for the contents of any such linked site.

**7. Modifications**
We may revise these terms of service at any time without notice. By using this application, you are agreeing to be bound by the then current version of these terms of service.
`;

const privacyContent = `
**Privacy Policy**

Last updated: January 2025

**Information We Collect**
We collect information you provide directly to us, such as when you create an account, subscribe to our newsletter, or contact us for support.

**How We Use Your Information**
- To provide, maintain, and improve our services
- To process transactions and send related information
- To send you technical notices and support messages
- To communicate with you about products, services, and events

**Information Sharing**
We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy.

**Data Security**
We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.

**Cookies**
We use cookies and similar tracking technologies to track activity on our service and hold certain information.

**Changes to This Privacy Policy**
We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page.

**Contact Us**
If you have any questions about this Privacy Policy, please contact us.
`;

export default function LegalModal({ isOpen, onClose, type }) {
  if (!isOpen) return null;

  const content = type === 'terms' ? termsContent : privacyContent;
  const title = type === 'terms' ? 'Terms of Service' : 'Privacy Policy';
  const icon = type === 'terms' ? FileText : Shield;
  const Icon = icon;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] flex flex-col">
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center gap-3">
            <Icon className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6">
          <div className="prose prose-slate max-w-none">
            {content.split('\n').map((paragraph, index) => {
              if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                return (
                  <h3 key={index} className="text-lg font-semibold text-slate-900 mt-6 mb-3">
                    {paragraph.replace(/\*\*/g, '')}
                  </h3>
                );
              }
              if (paragraph.trim() === '') return <br key={index} />;
              return (
                <p key={index} className="text-slate-700 leading-relaxed mb-4">
                  {paragraph}
                </p>
              );
            })}
          </div>
        </div>
        
        <div className="p-6 border-t">
          <Button onClick={onClose} className="w-full">
            I Understand
          </Button>
        </div>
      </div>
    </div>
  );
}