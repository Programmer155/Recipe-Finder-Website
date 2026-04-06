import {
  Utensils as UtensilsIcon,
  ArrowLeft as ArrowIcon,

} from "lucide-react";



const Navbar = () => {
  return (
   
    <header className="w-full px-36 py-4 flex items-center justify-between">
      {/* Left */}
      <div>
        <h1 className="flex items-center justify-center gap-2 text-xl font-medium cursor-pointer">
          <div className="bg-orange-400 p-2 rounded-xl">
            <UtensilsIcon size={18} className="text-white" />
          </div>
          Recipe Finder
        </h1>
      </div>
      {/* Right */}
      <div className="flex items-center justify-center gap-6 text-sm font-medium cursor-pointer">
        <button>Log In</button>
        <div className="bg-orange-400 py-2 rounded-xl px-5">
          <button>Sign Up</button>
        </div>
      </div>
      
    </header>
    
  )
}
export default Navbar;