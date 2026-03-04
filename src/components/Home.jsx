import React, { useEffect } from 'react'
import apiClient from '../../api/axios';
import { useLoaderData } from 'react-router-dom';
import CardContainer from './CardContainer';

let cachedCards = null;

export default function Home() {
    const cards = useLoaderData();
    console.log(cards.data);
    return (
        <div  >
            <div className="w-4/5 md:w-4/5 lg:w-4/5 xl:w-3/5 min-h-full mx-auto ">
                <CardContainer cards={cards} />
            </div>
        </div>
    )
}

export async function cardLoader() {
    if (cachedCards) return cachedCards;
    try {
        const res = await apiClient.get('https://db.ygoprodeck.com/api/v7/cardinfo.php');
        cachedCards = res.data.data;
        return cachedCards;
    } catch (error) {
        throw new Response(error.message || "Failed to load cards.");
    }
}