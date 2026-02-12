function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                
                {/* Contact Title */}
                <div className="text-lg font-semibold">
                    Contactos:
                </div>

                {/* Social Links Container */}
                <div className="flex flex-wrap justify-center gap-6">
                    <a href="#" className="flex items-center hover:text-indigo-400 transition-colors">
                        <i className="fa-solid fa-phone mr-2"></i>
                        <span>+546-160000</span>
                    </a>
                    <a href="#" target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-indigo-400 transition-colors">
                        <i className="fa-brands fa-facebook mr-2"></i>
                        <span>EduMultipro_08</span>
                    </a>
                    <a href="#" target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-indigo-400 transition-colors">
                        <i className="fa-brands fa-instagram mr-2"></i>
                        <span>EduMultipro_08</span>
                    </a>
                    <a href="mailto:Edu_Pro@gmail.com" className="flex items-center hover:text-indigo-400 transition-colors">
                        <i className="fa-regular fa-envelope mr-2"></i>
                        <span>Edu_Pro@gmail.com</span>
                    </a>
                    <a href="#" target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-indigo-400 transition-colors">
                        <i className="fa-solid fa-globe mr-2"></i>
                        <span>EduMultiPro</span>
                    </a>
                </div>
            </div>
        </div>
    </footer>
  );
}

export default Footer;