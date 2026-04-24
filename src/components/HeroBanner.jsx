import React, { useEffect, useState } from 'react'
import { remoteConfig } from '../firebase'; // Import dari file yang baru dibuat
import { fetchAndActivate, getString } from 'firebase/remote-config';
import foodImg from '../assets/food-banner.webp'
import travelImg from '../assets/travel-banner.jpg'
import entertaimentImg from '../assets/entertaiment-banner.webp'

const HeroBanner = () => {
    const [category, setCategory] = useState(foodImg);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const activateConfig = async () => {
            await fetchAndActivate(remoteConfig);
            const variant = getString(remoteConfig, "naufal_category");
            console.log({ variant_value: variant });

            if (variant === "food") {
                setCategory(foodImg);
            } else if (variant === "travel") {
                setCategory(travelImg);
            } else if (variant === "entertaiment") {
                setCategory(entertaimentImg);
            }

            setLoading(false);
        };
        activateConfig();
    }, []);
    
    function datalayerCobaSekarang () {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
            event: 'coba_sekarang',
        });
        console.log("data layer coba sekarang terpush");
        
    }

    return (
        <>
            {loading ? <div className="w-full h-full flex justify-center items-center"><h1 className='text-2xl text-blue-400 my-10'>Loading...</h1></div> : 
            (<section className="relative isolate overflow-hidden bg-slate-950">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: `linear-gradient(90deg, rgba(2,6,23,.82) 0%, rgba(2,6,23,.55) 45%, rgba(2,6,23,.25) 100%), url('${category}')`,
                    }}
                />
                <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 sm:py-24 md:grid-cols-2">
                    <div>
                        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                            My Hero banner Promotion
                        </h1>
                        <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85">
                            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Earum, molestiae molestias consectetur necessitatibus amet explicabo eveniet praesentium ut assumenda error.
                        </p>

                        <div className="mt-7 flex flex-wrap gap-3">
                            <a
                                href="#kontak"
                                className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700"
                                onClick={datalayerCobaSekarang}
                            >
                                Coba Sekarang
                            </a>
                            <a
                                href="#fitur"
                                className="rounded-xl border border-white/30 bg-white/0 px-5 py-3 text-sm font-bold text-white hover:bg-white/10"
                            >
                                Lihat Fitur
                            </a>
                        </div>
                    </div>
                </div>
            </section>)}
            
        </>

    )
}

export default HeroBanner