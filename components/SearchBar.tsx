import React from 'react';

const SearchBar: React.FC<{value:string,onChange:(v:string)=>void,onSubmit?:()=>void}> = ({value,onChange,onSubmit}) => {
  return (
    <form onSubmit={(e)=>{e.preventDefault(); onSubmit && onSubmit();}} className="w-full">
      <div className="flex items-center gap-2">
        <input value={value} onChange={(e)=>onChange(e.target.value)} placeholder="Search articles..." className="flex-1 px-4 py-2 border rounded" />
        <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded">Search</button>
      </div>
    </form>
  );
}

export default SearchBar;
