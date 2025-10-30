import { Menu, X } from "lucide-react"
import { useState } from "react"

export default function Navbar() {
    const [mobileMenuIsOpen, setMobileMenuIsOpen] = useState(false)
    
    return (
        <nav className="fixed top-0 w-full z-50 transition-all duration-300 bg-red-950/20 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-in slide-in-from-top duration-300">
                {/* Header with Logo and Mobile Menu Button */}
                <div className="flex justify-between items-center h-14 sm:h-16 md:h-20">
                    {/* Mobile Menu Button - Left */}
                    <button 
                        className="md:hidden text-gray-300 hover:text-white transition-colors duration-200"
                        onClick={() => setMobileMenuIsOpen((prev) => !prev)}
                    >
                        {mobileMenuIsOpen ? (
                            <X className="w-6 h-6 sm:w-7 sm:h-7" />
                        ) : (
                            <Menu className="w-6 h-6 sm:w-7 sm:h-7" />
                        )}
                    </button>

                    {/* Logo - Centered */}
                    <div className="flex items-center space-x-2 group cursor-pointer absolute left-1/2 transform -translate-x-1/2">
                        <img 
                            src="vite.svg" 
                            alt="CodeFlow" 
                            className="w-6 h-6 sm:w-8 sm:h-8"
                        />
                        <span className="text-lg sm:text-xl md:text-2xl font-medium">
                            <span className="text-white">Code</span>
                            <span className="text-blue-400">Flow</span>
                        </span>
                    </div>

                    {/* Spacer for balance */}
                    <div className="md:hidden w-6 h-6"></div>
                </div>

                {/* Desktop Navigation Links - Centered below logo */}
                <div className="hidden md:flex justify-center items-center pb-4 ">
                    <div className="flex items-center space-x-8">
                        <a href="#features" className="text-gray-300 hover:text-white transition-colors duration-200 font-medium">Features</a>
                        <a href="#pricing" className="text-gray-300 hover:text-white transition-colors duration-200 font-medium">Pricing</a>
                        <a href="#testimonials" className="text-gray-300 hover:text-white transition-colors duration-200 font-medium">Testimonials</a>
                    </div>
                </div>

                {/* Mobile Menu Dropdown */}
                {mobileMenuIsOpen && (
                    <div className="md:hidden bg-red-900/90 backdrop-blur-sm rounded-lg mt-2 p-4">
                        <div className="flex flex-col space-y-4">
                            <a href="#features" className="text-gray-300 hover:text-white transition-colors duration-200 font-medium py-2" onClick={() => setMobileMenuIsOpen(false)}>Features</a>
                            <a href="#pricing" className="text-gray-300 hover:text-white transition-colors duration-200 font-medium py-2" onClick={() => setMobileMenuIsOpen(false)}>Pricing</a>
                            <a href="#testimonials" className="text-gray-300 hover:text-white transition-colors duration-200 font-medium py-2" onClick={() => setMobileMenuIsOpen(false)}>Testimonials</a>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    )
}