import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-slate-50 border-t py-12 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="col-span-1 md:col-span-1">
                    <Link href="/" className="text-2xl font-bold gradient-text mb-4 block">
                        PolicyAssist
                    </Link>
                    <p className="text-slate-500 text-sm">
                        Revolutionizing document understanding with high-performance AI.
                    </p>
                </div>

                <div>
                    <h4 className="font-bold mb-4">Product</h4>
                    <ul className="space-y-2 text-sm text-slate-500">
                        <li><Link href="#" className="hover:text-primary-blue">Features</Link></li>
                        <li><Link href="#" className="hover:text-primary-blue">Security</Link></li>
                        <li><Link href="#" className="hover:text-primary-blue">Business</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold mb-4">Company</h4>
                    <ul className="space-y-2 text-sm text-slate-500">
                        <li><Link href="#" className="hover:text-primary-blue">About Us</Link></li>
                        <li><Link href="#" className="hover:text-primary-blue">Careers</Link></li>
                        <li><Link href="#" className="hover:text-primary-blue">Blog</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold mb-4">Legal</h4>
                    <ul className="space-y-2 text-sm text-slate-500">
                        <li><Link href="#" className="hover:text-primary-blue">Privacy Policy</Link></li>
                        <li><Link href="#" className="hover:text-primary-blue">Terms of Service</Link></li>
                        <li><Link href="#" className="hover:text-primary-blue">Cookie Policy</Link></li>
                    </ul>
                </div>
            </div>

            <div className="max-w-7xl mx-auto mt-12 pt-8 border-t flex flex-col md:row justify-between items-center text-sm text-slate-400">
                <p>© 2026 PolicyAssist. All rights reserved.</p>
                <div className="flex space-x-6 mt-4 md:mt-0">
                    <Link href="#" className="hover:text-primary-blue">Twitter</Link>
                    <Link href="#" className="hover:text-primary-blue">LinkedIn</Link>
                    <Link href="#" className="hover:text-primary-blue">GitHub</Link>
                </div>
            </div>
        </footer>
    );
}
