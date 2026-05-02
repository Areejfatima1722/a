"use client";
import { useState } from "react";

type PageType = "home" | "tools" | "features" | "pricing" | "contact";

export default function Page(){
  const [page,setPage]=useState<PageType>("home");

  const img: Record<PageType,string>={
    home:"https://images.unsplash.com/photo-1677442136019-21780ecad995",
    tools:"https://images.unsplash.com/photo-1555949963-aa79dcee981c",
    features:"https://images.unsplash.com/photo-1518770660439-4636190af475",
    pricing:"https://images.unsplash.com/photo-1554224154-26032fced8bd",
    contact:"https://images.unsplash.com/photo-1517245386807-bb43f82c33c4"
  };

  return(
    <div className="min-h-screen flex flex-col bg-purple-100">
      <nav className="flex justify-between p-4 bg-purple-600 text-white">
        <h1>AI Tools</h1>
        <div className="flex gap-6">
          {(["home","tools","features","pricing","contact"] as PageType[]).map(p=>(
            <button key={p} onClick={()=>setPage(p)}>{p}</button>
          ))}
        </div>
      </nav>

      <div className="flex-1 p-6">
        <img src={img[page]} className="rounded"/>
      </div>

      <footer className="text-center p-4 bg-purple-600 text-white mt-auto">© 2026</footer>
    </div>
  );
}