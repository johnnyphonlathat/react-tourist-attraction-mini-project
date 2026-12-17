function SearchBar({ value, onChange }) {
  return (
    <header className="mx-auto mb-7 max-w-[660px] text-center sm:mb-9">
      <h1 className="mb-6 text-5xl font-bold tracking-tight text-sky-600 sm:text-6xl">
        เที่ยวไหนดี
      </h1>
      <label className="block border-b border-slate-300 focus-within:border-sky-500">
        <span className="sr-only">ค้นหาสถานที่ท่องเที่ยว</span>
        <input
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="หาที่เที่ยวแล้วไปกัน..."
          className="w-full border-0 bg-transparent px-2 py-3 text-center text-base text-slate-800 outline-none placeholder:text-slate-400"
        />
      </label>
    </header>
  );
}

export default SearchBar;
