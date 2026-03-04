import React, { useState, useEffect, useRef } from 'react'

export default function Card({ card }) {
    const [isLoaded, setIsLoaded] = useState(false);
    const imageRef = useRef(null);

    const imageURL = `/images/${card.id}_0.jpg`;

    const isSpecial = ["spell", "trap", "token"].includes(card.frameType);
    const cardType = !isSpecial && card.typeline ? `[${card.typeline.join("/")}]` : "";

    useEffect(() => {

        setIsLoaded(false);

        if (imageRef.current?.complete) {
            setIsLoaded(true);
        }
    }, [card.id]);

    return (
        <div className='grid grid-cols-2 h-full relative'>
            <div className="col-span-2 xl:col-span-1  h-full text-white flex items-center justify-center p-4">
                <img
                    ref={imageRef}
                    key={card.id}
                    src={imageURL}
                    onLoad={() => setIsLoaded(true)}
                    className={`
                        h-[75vh] max-w-full object-contain
                        transition-all duration-500 ease-out
                        ${isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-95"}
                        hover:scale-105 hover:-translate-y-2
                    `}

                    alt={card.name}

                />

            </div>
            <div
                className={`
                col-span-1  xl:flex xl:flex-col p-4 hidden justify-center`}
            >
                <h1 className='ygoMatrixNew text-5xl text-center pb-3'>{card.name}</h1>
                <p className='ygoAttributes text-3xl text-center pb-3'>{cardType}</p>
                <p className={`text-2xl ${card.frameType == "normal" ? "ygoNormalMonster" : "ygoMatrixEffect"} whitespace-pre-line pb-3 px-2`}>{card.desc}</p>
                {!isSpecial && (
                    <div className='grid grid-cols-2 gap-4 mx-4 px-10 ygoMatrixNew text-center text-4xl'>
                        <p>ATK / {card.atk}</p>
                        <p>DEF / {card.def}</p>
                    </div>
                )}
            </div>
        </div >
    )
}
