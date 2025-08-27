import React from 'react';
import { Rocket, LayoutDashboard, Eye, Paintbrush, FileCode, Server, Zap, MessageSquare, DollarSign, Save, ExternalLink, Code2 } from 'lucide-react';

const Docs = () => {
    return (
        <div className="min-h-screen bg-slate-50 p-8">
            <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-xl p-8 md:p-12">
                <header className="text-center mb-12">
                    <Rocket className="w-16 h-16 mx-auto text-blue-600 mb-4" />
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-800">Your Guide to Customizing Your Landing Page</h1>
                    <p className="mt-4 text-lg text-slate-600">
                        Welcome! This guide will walk you through everything you need to know to customize this template for your own business, all **without writing a single line of code**.
                    </p>
                </header>

                <hr className="my-12" />

                <section className="mb-12">
                    <h2 className="text-3xl font-semibold text-slate-800 mb-6 flex items-center"><FileCode className="w-8 h-8 mr-3 text-blue-500"/>The Big Picture: How It Works</h2>
                    <p className="text-slate-700 leading-relaxed mb-4">
                        Think of this app as having two sides:
                    </p>
                    <ul className="list-disc list-inside space-y-4">
                        <li className="flex items-start">
                            <LayoutDashboard className="w-6 h-6 mr-3 mt-1 text-green-500 flex-shrink-0" />
                            <div>
                                <span className="font-bold text-slate-800">The Admin Dashboard:</span> This is your control room. You'll change text, upload images, set prices, and customize the look and feel here.
                            </div>
                        </li>
                        <li className="flex items-start">
                            <Eye className="w-6 h-6 mr-3 mt-1 text-purple-500 flex-shrink-0" />
                            <div>
                                <span className="font-bold text-slate-800">The Landing Page:</span> This is the public website your customers will see. It automatically updates with the changes you make in the dashboard.
                            </div>
                        </li>
                    </ul>
                </section>

                <section className="mb-12">
                    <h2 className="text-3xl font-semibold text-slate-800 mb-6">Step-by-Step Customization Guide</h2>
                    <div className="space-y-8">
                        <div>
                            <h3 className="text-xl font-bold text-slate-700 mb-2 flex items-center"><span className="text-blue-500 font-bold mr-3">1.</span> Open the Dashboard</h3>
                            <p className="text-slate-700 leading-relaxed">Navigate to the <code className="bg-slate-200 text-slate-800 px-1 rounded">Dashboard</code> page using the sidebar on the left. This is where all the magic happens.</p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-slate-700 mb-4 flex items-center"><span className="text-blue-500 font-bold mr-3">2.</span> Use the Tabs to Customize Each Section</h3>
                            <div className="space-y-4 pl-8 border-l-4 border-blue-200">
                                <p className="flex items-center"><Paintbrush className="w-5 h-5 mr-3 text-blue-500"/><strong>[Design] & [Media] Tabs:</strong> Set your theme, brand colors, and upload your company logo.</p>
                                <p className="flex items-center"><Zap className="w-5 h-5 mr-3 text-blue-500"/><strong>[Features] Tab:</strong> List what makes your product great. Add new features with icons and descriptions.</p>
                                <p className="flex items-center"><MessageSquare className="w-5 h-5 mr-3 text-blue-500"/><strong>[Testimonials] Tab:</strong> Add customer quotes to build trust. Upload their photos for more impact.</p>
                                <p className="flex items-center"><DollarSign className="w-5 h-5 mr-3 text-blue-500"/><strong>[Pricing] Tab:</strong> Define your subscription plans, set prices, and list the features for each tier.</p>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-slate-700 mb-2 flex items-center"><span className="text-blue-500 font-bold mr-3">3.</span> Save Your Changes</h3>
                            <p className="text-slate-700 leading-relaxed bg-yellow-100 border-l-4 border-yellow-400 p-4 rounded">
                                <Save className="w-5 h-5 mr-2 inline-block"/>
                                **VERY IMPORTANT:** After making changes, always click the blue <strong className="font-mono">Save Changes</strong> button. Your changes will not appear on the live site until you save them.
                            </p>
                        </div>
                        
                        <div>
                            <h3 className="text-xl font-bold text-slate-700 mb-2 flex items-center"><span className="text-blue-500 font-bold mr-3">4.</span> Preview Your Masterpiece</h3>
                            <p className="text-slate-700 leading-relaxed">Click the <code className="bg-slate-200 text-slate-800 px-1 rounded">Preview</code> link in the main sidebar to see a full-screen view of your new landing page.</p>
                        </div>
                    </div>
                </section>
                
                <hr className="my-12" />

                <section className="mb-12">
                    <h2 className="text-3xl font-semibold text-slate-800 mb-6 flex items-center"><Server className="w-8 h-8 mr-3 text-blue-500"/>Taking Your Page Live</h2>
                     <p className="text-slate-700 leading-relaxed mb-4">
                        The best part is, your page is already live! The platform hosts it for you automatically. If you want to use your own domain (e.g., <code className="bg-slate-200 text-slate-800 px-1 rounded">www.yourbusiness.com</code>), you can:
                    </p>
                     <ul className="list-decimal list-inside space-y-2 text-slate-700">
                        <li>Go to your app's settings and download the code to GitHub.</li>
                        <li>Give the downloaded code to a developer to host on a service like Vercel or Netlify.</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-3xl font-semibold text-slate-800 mb-6 flex items-center"><Code2 className="w-8 h-8 mr-3 text-blue-500"/>For Developers (Advanced)</h2>
                     <p className="text-slate-700 leading-relaxed mb-4">
                        If you have a developer, they can extend this platform further. The code is well-structured:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-slate-700">
                        <li><code className="bg-slate-200 text-slate-800 px-1 rounded">pages/</code>: Contains the main page files like `LandingPage.js` and `Dashboard.js`.</li>
                        <li><code className="bg-slate-200 text-slate-800 px-1 rounded">components/</code>: Contains all the reusable parts.</li>
                        <li><code className="bg-slate-200 text-slate-800 px-1 rounded">entities/LandingPageConfig.json</code>: Defines the "shape" of your data. Add new fields here to add more customizable sections.</li>
                    </ul>
                </section>

            </div>
        </div>
    );
};

export default Docs;