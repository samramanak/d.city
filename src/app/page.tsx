"use client";
import React from "react";
import Image from "next/image";

export default function DreamCity() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-purple-900 via-blue-900 to-black text-white">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-black/60 backdrop-blur-md shadow-lg">
        <nav className="container mx-auto flex justify-between items-center p-5">
          <h1 className="text-3xl font-extrabold text-pink-400 italic animate-pulse">🌆 Dream City</h1>
          <ul className="flex gap-8 text-lg">
            <li><a href="#home" className="hover:text-pink-400">Home</a></li>
            <li><a href="#about" className="hover:text-pink-400">About</a></li>
            <li><a href="#contact" className="hover:text-pink-400">Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* Home Section */}
      <section id="home" className="relative h-[80vh] flex flex-col items-center justify-center text-center">
        <Image
          src="/ci1.jpg"
          alt="Dream City Skyline"
          fill
          className="object-cover brightness-50 z-[-1]"
        />
        <h2 className="text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-300 to-blue-400 mb-4 animate-bounce">
          Welcome to Dream City
        </h2>
        <p className="text-xl italic text-gray-200 mb-4">Where lights never fade and dreams never end.</p>
        <h3 className="text-2xl font-semibold text-yellow-400">Created by Samra Manak</h3>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gradient-to-br from-purple-950 to-blue-950 text-center">
        <h2 className="text-4xl font-bold text-pink-300 mb-6">About Dream City</h2>
        <p className="max-w-3xl mx-auto text-lg text-gray-300 leading-relaxed mb-10">
          Dream City is a vision of perfection — a place where lights shimmer through endless nights,
          where creativity and peace live together. Every street tells a story, every building holds a dream.  
          Samra Manak imagined a world where hearts find calm beneath glowing skies.
        </p>

        <div className="flex justify-center">
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src="/ci2.jpg"
              alt="Beautiful Dream City View"
              width={500}
              height={350}
              className="rounded-3xl hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-t from-black via-purple-900 to-blue-900 text-center">
        <h2 className="text-4xl font-bold text-pink-400 mb-8">Contact Us</h2>
        <p className="text-lg text-gray-300 mb-10 max-w-2xl mx-auto">
          Want to be a part of this glowing world?  
          Get in touch with <span className="text-yellow-400 font-semibold">Samra Manak</span> and explore your dream.
        </p>

        <div className="flex justify-center">
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src="/ci3.jpg"
              alt="City Night Lights"
              width={500}
              height={350}
              className="rounded-3xl hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

        <div className="mt-10 text-lg">
          <p className="text-yellow-400">📞 </p>
          <p className="text-gray-400 italic">Step into a city built on dreams.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-center py-5 text-gray-400">
        <p>© 2025 Dream City | Designed by <span className="text-pink-400">Samra Manak</span></p>
      </footer>
    </main>
  );
}
