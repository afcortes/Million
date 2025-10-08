import Header from '@/components/layout/Header';
import React from 'react';
import Head from 'next/head';

const Banner = () => {
  return (
    <div className='min-h-screen flex flex-col'>
      <Head>
        <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@700;900&display=swap" rel="stylesheet" />
      </Head>
      <div className="relative bg-cover bg-center text-white snap-start flex-1 flex items-center justify-center" style={{ backgroundImage: "url('https://cdn.millionluxury.com/image-resizing?image=https://static.millionluxury.com/spinfile/Spin/Data/Estate/IMG/08778e22949a499e8081cd66bd654a3a.jpg&width=2596&height=1622')" }}>
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 pt-20">
          <div className="w-full flex flex-col md:flex-row md:justify-center md:items-center md:space-x-16">
            <div className="flex-1 text-center md:text-right">
              <h1 className="text-4xl md:text-6xl tracking-tight" style={{ fontFamily: 'Cinzel, serif', fontWeight: 400 }}>
                #1 Team In The US
              </h1>
              <p className="mt-2 text-lg md:text-2xl" style={{ fontFamily: 'Cinzel, serif', fontWeight: 400 }}>In New Construction</p>
            </div>
            <div className="flex-1 text-center md:text-left mt-8 md:mt-0">
              <p className="text-3xl md:text-5xl" style={{ fontFamily: 'Cinzel, serif', fontWeight: 400 }}>More Than $2.1 Billion</p>
              <p className="mt-2 text-base md:text-xl" style={{ fontFamily: 'Cinzel, serif', fontWeight: 400 }}>In Sales</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
