import evernoteImg from './assets/logo.png';

function Encabezado() {
  return (
    <header className="bg-white dark:bg-gray-800 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-20">
                {/* Logo and Title */}
                <div className="flex items-center">
                    <div className="flex-shrink-0">
                        <img className="h-12 w-auto" src={evernoteImg} alt="EduMultiPro Logo" />
                    </div>
                    <div className="ml-4">
                        <h1 className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">EduMultiPro</h1>
                    </div>
                </div>

                {/* Slogan (Hidden on small screens) */}
                <div className="hidden md:block">
                    <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 italic">
                        "Tu Aliado En El Camino Educativo"
                    </h3>
                </div>
            </div>
        </div>
    </header>
  );
}

export default Encabezado;