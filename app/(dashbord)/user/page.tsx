import FilterPanel from "@/app/components/FiltersList";
import { Search } from "lucide-react";
import React from "react";

const page = () => {
  return (
    <div className="p-3 md:p-4 h-full overflow-y-auto mb-12 md:mb-0">
      <div className="md:bg-primary/5 md:p-4 rounded-xl overflow-y-auto h-full scrollbar-none">
        <div className="relative flex-1 bg-white rounded-sml p-2 md:p-3 flex items-center justify-start gap-2 md:px-5 shadow-icons md:shadow-none">
          <Search className=" text-gray-400 h-5 w-5" />
          <input
            placeholder={"search....."}
            className="px-2 py-1 focus:outline-none border-0 w-full rounded-xl"
          />
          <FilterPanel />
        </div>
        <div className="mt-4">
              <h2 className="text-xl font-bold mb-4">Trending</h2>
        </div>
        <div className="flex items-center justify-between mb-6">
         <div className="filters flex items-start justify-start gap-2 overflow-x-auto">
          <button className="cursor-pointer flex-shrink-0 flex items-center justify-center gap-1 px-2 py-2 rounded hover:bg-[#30AFDD40] ">
            Music
          </button>
          <button className="cursor-pointer flex-shrink-0 flex items-center justify-center gap-1 px-2 py-2 rounded hover:bg-[#30AFDD40] ">
            Acterrs
          </button>
          <button className="cursor-pointer flex-shrink-0 flex items-center justify-center gap-1 px-2 py-2 rounded hover:bg-[#30AFDD40] ">
            Actors
          </button>
          <button className="cursor-pointer flex-shrink-0 flex items-center justify-center gap-1 px-2 py-2 rounded hover:bg-[#30AFDD40] ">
            Instagram
          </button>
          <button className="cursor-pointer flex-shrink-0 flex items-center justify-center gap-1 px-2 py-2 rounded hover:bg-[#30AFDD40] ">
            TikTok
          </button>
         </div>
        </div>
      </div>
     
    </div>
  );
};

export default page;
