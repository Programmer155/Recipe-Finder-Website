import {
  Utensils as UtensilsIcon,
  ArrowLeft as ArrowIcon,
  Timer as TimerIcon,
  CookingPot as PotIcon,
  UsersRound as UsersIcon
} from "lucide-react";

import Pasta from "../../assets/Pasta.webp";

const Section = () => {
  return (
    <section>
      <div>
        <h1 className=" flex w-full px-36 py-4 gap-2 text-md font-medium cursor-pointer pt-8">
          <div>
            <ArrowIcon size={25} />
          </div>
          Back to Search
        </h1>
      </div>

      <div className="flex w-full px-36 py-4 gap-2 text-md font-medium pt-8">
        <div className="">
          <img
            src={Pasta}
            alt=""
            className="h-80 w-280 object-cover rounded-xl "
          />
        </div>
      </div>

      <div className="flex justify-center items-center w-full px-36 py-4 gap-2 pt-2">
        <div className="text-5xl font-bold">Spicy Tomato Basil Pasta</div>
      </div>

      <div className="flex justify-center items-center w-full px-36 py-4 gap-2 pt-2">
        <div className="flex items-center gap-4 border-1 p-5 w-35 h-15 rounded-xl">
          <div className="">
            <div className="text-orange-400">
              <TimerIcon size={25} />
            </div>
          </div>
          <div className=" font-bold ">
            <div className="text-sm text-gray-400">PREP</div>
            <div className="text-sm ">20 min</div>
          </div>
        </div>

        <div className="flex items-center gap-4 border-1 p-5 w-35 h-15 rounded-xl">
          <div className=""> 
            <div className="text-orange-400"><PotIcon size={25}/></div>
          </div>
          <div className=" font-bold ">
            <div className="text-sm text-gray-400">Cook</div>
            <div className="text-sm ">15 min</div>
          </div>
           
        </div>

        <div className="flex items-center gap-4 border-1 p-5 w-35 h-15 rounded-xl">
          <div className=""> 
            <div className="text-orange-400"><UsersIcon size={25}/></div>
          </div>
          <div className=" font-bold ">
            <div className="text-sm text-gray-400">Servings</div>
            <div className="text-sm ">4 ppl </div>
          </div>
           
        </div>
      </div>
    </section>
  );
};

export default Section;
