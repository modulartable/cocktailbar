import React, { SetStateAction, Dispatch } from "react";
import { SearchProps, IEventProps } from "../interfaces/Interfaces";


const SearchBox = ({ search, setSearch, error, handleKeyDown }: SearchProps) => {
  return (
    <div className="flex flex-col justify-center items-center">
      <div className="p-3">
        <input
          type="text"
          max="20"
          role="search"
          alt="Searchbox"
          aria-label="search"
          placeholder="What drink would you like?"
          className="p-3 border-black border-2 rounded-md w-60"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
          }}
          onKeyDown={(event) => {
            handleKeyDown(event)
          }}
          required
        />
      </div>
      {error ? <h1 className="text-white italic">
              Please enter a cocktail name
            </h1>: ''}
      
    </div>
  );
};

export { SearchBox };
