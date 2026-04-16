"use client";
import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../components/ui/sheet";
import { Icons as IconsTypes } from "../lib/types";
import Icons from "../components/Icons";

interface FilterState {
  gender: string[];
  category: string[];
  startingPrice: string[];
  deliveryTime: string[];
}

const initialFilters: FilterState = {
  gender: [],
  category: [],
  startingPrice: [],
  deliveryTime: [],
};

const genderOptions = [
  { id: "male", label: "Male" },
  { id: "female", label: "Female" },
  { id: "other", label: "Other" },
];

const categoryOptions = [
  { id: "tiktok", label: "TikTok" },
  { id: "actor", label: "Actor" },
  { id: "music", label: "Music" },
  { id: "youtuber", label: "Youtuber" },
  { id: "instagram", label: "Instagram" },
  { id: "comedy", label: "Comedy" },
  { id: "athletes", label: "Athletes" },
];

const priceOptions = [
  { id: "less-2000", label: "Less Than PKR 2000" },
  { id: "2000-5000", label: "PKR 2000-5000" },
  { id: "5000-10000", label: "PKR 5000-10000" },
  { id: "10000-20000", label: "PKR 10000-20000" },
  { id: "20000-plus", label: "PKR 20000+" },
];

const deliveryTimeOptions = [
  { id: "1-day", label: "1 Day" },
  { id: "2-3-days", label: "2-3 Days" },
  { id: "4-7-days", label: "4-7 Days" },
  { id: "1-week-plus", label: "1 Week+" },
];

type props = {
  styles?: string;
};

const FiltersList = ({ styles }: props) => {
  const [filters, setFilters] = useState<FilterState>(initialFilters);

  const handleFilterChange = (
    category: keyof FilterState,
    value: string,
    checked: boolean
  ) => {
    setFilters((prev) => ({
      ...prev,
      [category]: checked
        ? [...prev[category], value]
        : prev[category].filter((item) => item !== value),
    }));
  };

  const handleClearFilters = () => {
    setFilters(initialFilters);
  };

  const hasActiveFilters = Object.values(filters).some(
    (filterArray) => filterArray.length > 0
  );
  return (
    <>
      <div className={`${styles || ""}`}>
        <div className="max-h-[600px] overflow-y-auto">
          <div className="py-4 space-y-6">
            {/* Gender Section */}
            <div>
              <h3 className="text-base font-semibold text-gray-900 mb-3">
                Gender
              </h3>
              <div className="grid grid-cols-3 gap-4">
                {genderOptions.map((option) => (
                  <div key={option.id} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id={`gender-${option.id}`}
                      checked={filters.gender.includes(option.id)}
                      onChange={(e) =>
                        handleFilterChange(
                          "gender",
                          option.id,
                          e.target.checked as boolean
                        )
                      }
                    />
                    <label
                      htmlFor={`gender-${option.id}`}
                      className="text-sm font-medium text-gray-700 cursor-pointer"
                    >
                      {option.label}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Category Section */}
            <div>
              <h3 className="text-base font-semibold text-gray-900 mb-3">
                Category
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {categoryOptions.map((option) => (
                  <div key={option.id} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id={`category-${option.id}`}
                      checked={filters.category.includes(option.id)}
                      onChange={(e) =>
                        handleFilterChange(
                          "category",
                          option.id,
                          e.target.checked as boolean
                        )
                      }
                    />
                    <label
                      htmlFor={`category-${option.id}`}
                      className="text-sm font-medium text-gray-700 cursor-pointer"
                    >
                      {option.label}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Starting Price Section */}
            <div>
              <h3 className="text-base font-semibold text-gray-900 mb-3">
                Starting Price
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {priceOptions.map((option) => (
                  <div key={option.id} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id={`price-${option.id}`}
                      checked={filters.startingPrice.includes(option.id)}
                      onChange={(e) =>
                        handleFilterChange(
                          "startingPrice",
                          option.id,
                          e.target.checked as boolean
                        )
                      }
                    />
                    <label
                      htmlFor={`price-${option.id}`}
                      className="text-sm font-medium text-gray-700 cursor-pointer"
                    >
                      {option.label}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Delivery Time Section */}
            <div>
              <h3 className="text-base font-semibold text-gray-900 mb-3">
                Delivery Time
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {deliveryTimeOptions.map((option) => (
                  <div key={option.id} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id={`delivery-${option.id}`}
                      checked={filters.deliveryTime.includes(option.id)}
                      onChange={(e) =>
                        handleFilterChange(
                          "deliveryTime",
                          option.id,
                          e.target.checked as boolean
                        )
                      }
                    />
                    <label
                      htmlFor={`delivery-${option.id}`}
                      className="text-sm font-medium text-gray-700 cursor-pointer"
                    >
                      {option.label}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="border-t border-gray-200 p-4">
          <div className="flex gap-3">
            <button
              onClick={handleClearFilters}
              disabled={!hasActiveFilters}
              className="flex-1 bg-transparent btn btn--primary"
            >
              Clear All
            </button>
            <button className="flex-1 btn btn--secondary">
              Apply Filters
              {hasActiveFilters && (
                <span className="ml-2 bg-white text-blue-600 rounded-full px-2 py-0.5 text-xs font-medium">
                  {Object.values(filters).reduce(
                    (total, filterArray) => total + filterArray.length,
                    0
                  )}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

const FilterPanel = () => {
  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth <= 768);

    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      {isMobile ? (
        <>
          <Sheet>
            <SheetTrigger asChild>
              <button className="cursor-pointer w-8 h-8 flex items-center justify-center">
                <Icons icon="filter" className="h-5 w-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle className="flex items-center justify-start gap-2 pb-2 border-b">
                  <Icons icon="filter" className="w-5 h-5" />
                  <span>Add Filters</span>
                </SheetTitle>
                <FiltersList styles="max-h-[90vh] overflow-y-auto" />
              </SheetHeader>
            </SheetContent>
          </Sheet>
        </>
      ) : (
        <Dialog>
          <DialogTrigger asChild>
            <button className="cursor-pointer w-8 h-8 flex items-center justify-center">
              <Icons icon="filter" className="h-5 w-5" />
            </button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="flex items-center justify-start gap-2 pb-2 border-b">
                <Icons icon="filter" className="w-5 h-5" />
                <span>Add Filters</span>
              </DialogTitle>
              <FiltersList styles="max-h-[460px] overflow-y-auto scrollbar-none" />
            </DialogHeader>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
};

export default FilterPanel;
