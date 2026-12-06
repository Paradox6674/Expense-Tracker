import { useState } from 'react'
import{BellRing, ChevronDown} from 'lucide-react'
 const Detail = () => {
  const [Dropdown, setDropdown] = useState(false)

  return (
    <div>
       <div className="flex items-center mr-20 gap-4 pl-8">
        <button className="flex items-center gap-2 pl-2 align-bottom active:scale-95">
          <BellRing strokeWidth={2.25} />
        </button>
       
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTup07FETSya7vIXFB4ID7edSUAlOpZA1Xy0UMLQvtHmA&s"
            alt="Profile"
            className="w-10 h-10 rounded-full object-cover border-2 border-gray-300"
          />
          <span className="text-sm font-semibold">John Doe</span>
          <button
            onClick={() => setDropdown(!Dropdown)}
            className="flex items-center gap-1 active:scale-95"
          >
            <ChevronDown strokeWidth={2.25} />
          </button>
          {Dropdown && (
            <div className="absolute right-4 top-16 bg-white shadow-lg gap-4 rounded-lg p-4 w-52 flex flex-col">
              <button className="w-full text-left border-2  border-black py-2 px-4 active:scale-95 hover:bg-gray-100 rounded-lg">Profile</button>
              <button className="w-full text-left border-2 border-black py-2 px-4 active:scale-95 hover:bg-gray-100 rounded-lg">Settings</button>
              <button className="w-full text-left border-2 border-black py-2 px-4 active:scale-95 hover:bg-gray-100 rounded-lg">Logout</button>
            </div>
          )}
        </div>
    </div>
  )
}
export default Detail
