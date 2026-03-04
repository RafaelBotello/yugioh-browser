import React from 'react'

export default function SearchBox({ label, placeholder, value, handleSearch }) {
    return (
        <div className="col-span-2 w-auto">
            <label htmlFor="card-search" className="sr-only">Search Cards</label>
            <input
                id='cardSearch'
                type='text'
                autoComplete='off'
                className=' bg-searchBoxBG  text-[40px] ygoMatrixNew w-full min-h-full px-4 py-2 text-base border rounded-md transition border-gray-800 border-5 focus:ring focus:outline-none text-black'
                placeholder={placeholder}
                value={value}
                onChange={(event) => handleSearch(event.target.value)}
            />
        </div>
    )
}
