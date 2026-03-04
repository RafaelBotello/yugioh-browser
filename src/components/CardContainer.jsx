import React, { useEffect, useMemo, useState } from 'react'
import Card from './Card'
import SearchBox from './SearchBox'
import getFilteredCards from '../utils/searchUtils';

export default function CardContainer({ cards }) {

    const [searchText, setSearchText] = useState("");
    const [debouncedSearchText, setDebouncedSearchText] = useState("");

    const filteredCards = useMemo(() => {
        return getFilteredCards(cards, debouncedSearchText);
    }, [cards, debouncedSearchText]);

    useEffect(() => {
        const timer = setTimeout(() => { setDebouncedSearchText(searchText) }, 600);
        return () => clearTimeout(timer);
    }, [searchText])

    function handleSearchChange(inputSearch) {
        setSearchText(inputSearch);
    }


    return (
        <div className="grid grid-cols-2 grid-rows-[auto_1fr] gap-6 h-full">
            <div className="col-span-2 border-4 h-auto w-full">
                <SearchBox
                    placeholder={"Search cards..."}
                    value={searchText}
                    handleSearch={(value) => (
                        handleSearchChange(value)
                    )}
                />
            </div>
            <div className="col-span-2 min-h-full">
                {
                    filteredCards.length > 0 ?
                        (<Card key={filteredCards[0].id} card={filteredCards[0]} />) : (<p>No cards with this name found.</p>)
                }
            </div>
        </div>
    )
}
