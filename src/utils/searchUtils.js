export default function getFilteredCards(cards, debouncedSearchText){
    if (!Array.isArray(cards)) {
            return [];
        }

        const normalizedSearch = debouncedSearchText.toLowerCase().trim();

        if (!normalizedSearch) return cards;

        const searchWords = normalizedSearch.split(" ");

        const filteredCardSearch = cards.map(
            (card) => {
                const normalizedName = card.name.toLowerCase();
                const nameWordSet = new Set(normalizedName.split(" "));

                let score = 0;

                if (normalizedName === normalizedSearch) score += 100;
                if (normalizedName.startsWith(normalizedSearch)) score += 50;
                if (normalizedName.includes(normalizedSearch)) score += 20;

                const wordMatches = searchWords.filter(word => nameWordSet.has(word)).length;

                score += wordMatches * 10;

                return { ...card, score };

            }
        ).filter(card => card.score > 0).sort((a, b) => b.score - a.score);

        return filteredCardSearch;
}