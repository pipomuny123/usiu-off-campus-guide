 "use client";

import { useMemo, useState } from "react";

type Place = { id: number; name: string; category: string; icon: string; description: string; price: string; keywords: string };
const starterPlaces: Place[] = [
  { id: 1, name: "Affordable meals", category: "Food", icon: "🍛", description: "Student-friendly meal spots, menus and typical meal prices will appear here after verification.", price: "Prices to verify", keywords: "restaurant lunch dinner cafe food" },
  { id: 2, name: "Coffee and study spots", category: "Food", icon: "☕", description: "Cafés and quiet places where students can meet or study.", price: "Prices to verify", keywords: "coffee cafe study" },
  { id: 3, name: "Groceries and supermarkets", category: "Shopping", icon: "🛒", description: "Nearby grocery options and prices for common essentials.", price: "Prices to verify", keywords: "groceries supermarket shopping" },
  { id: 4, name: "Clothing and household shopping", category: "Shopping", icon: "🛍️", description: "Clothes, bedding, kitchenware and household basics.", price: "Prices to verify", keywords: "clothes bedding household" },
  { id: 5, name: "Pharmacies and personal care", category: "Essentials", icon: "🧴", description: "Pharmacies and personal-care shops with verified contact details.", price: "Details to verify", keywords: "pharmacy toiletries personal care" },
  { id: 6, name: "Stationery and printing", category: "Essentials", icon: "📚", description: "Printing, photocopying, stationery and academic supplies.", price: "Prices to verify", keywords: "stationery printing photocopy books" },
  { id: 7, name: "Laundry services", category: "Essentials", icon: "🧺", description: "Laundry services, service options and verified rates.", price: "Prices to verify", keywords: "laundry washing cleaning" },
  { id: 8, name: "Transport options", category: "Transport", icon: "🚌", description: "Useful routes, pickup points and fare guidance after verification.", price: "Fares to verify", keywords: "transport matatu bus taxi routes" },
];
const categories = ["All", "Food", "Shopping", "Essentials", "Transport"];

export default function Home() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [saved, setSaved] = useState<number[]>([]);
  const [showSaved, setShowSaved] = useState(false);

  const places = useMemo(() => starterPlaces.filter((place) => {
    const categoryMatch = category === "All" || place.category === category;
    const savedMatch = !showSaved || saved.includes(place.id);
    const textMatch = `${place.name} ${place.description} ${place.keywords}`.toLowerCase().includes(query.toLowerCase());
    return categoryMatch && savedMatch && textMatch;
  }), [category, query, saved, showSaved]);

  function toggleSaved(id: number) {
    setSaved((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  return (
    <>
      <header className="topbar"><a className="brand" href="#"><span className="logo">U</span> USIU OFF-CAMPUS GUIDE</a><nav><a href="#explore">Explore</a><a href="#orientation">New students</a><a href="#map">Map</a><a href="#business">For businesses</a></nav><a className="button small" href="mailto:hello@yourdomain.co.ke?subject=USIU%20Guide%20enquiry">Contact</a></header>
      <main>
        <section className="hero"><div className="heroInner"><div><span className="eyebrow">A STUDENT-POWERED LOCAL GUIDE</span><h1>New around USIU?<br/><em>Find your way.</em></h1><p>Discover student-friendly places, compare prices and get recommendations from people who know the neighbourhood. Explore around USIU-Africa and across Nairobi.</p><div className="search"><input aria-label="Search listings" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search food, groceries, transport..."/><a className="button" href="#explore">Explore</a></div><small>Free to browse · Local discoveries · Student perspectives</small></div><aside className="heroCard"><h2>What do you need today?</h2><div className="quickGrid"><div>🍲<b>Affordable food</b></div><div>🛒<b>Groceries & essentials</b></div><div>🧭<b>Find your way</b></div><div>⭐<b>Student reviews</b></div></div></aside></div></section>

        <section className="section" id="explore"><div className="sectionTitle"><div><h2>Explore the neighbourhood</h2><p>Browse useful categories around USIU-Africa.</p></div><button className="button secondary" onClick={() => { setCategory("All"); setShowSaved(false); setQuery(""); }}>View all</button></div>
          <div className="categories">{categories.map((item) => <button key={item} className={`category ${category === item ? "active" : ""}`} onClick={() => setCategory(item)}><span>{item === "All" ? "✨" : item === "Food" ? "🍜" : item === "Shopping" ? "🛍️" : item === "Essentials" ? "🧴" : "🚌"}</span><b>{item === "All" ? "Everything" : item}</b><small>{item === "All" ? "All categories" : `Explore ${item.toLowerCase()}`}</small></button>)}</div>
          <div className="filters"><button className={`chip ${!showSaved ? "selected" : ""}`} onClick={() => setShowSaved(false)}>All listings</button><button className={`chip ${showSaved ? "selected" : ""}`} onClick={() => setShowSaved(true)}>My saved places ♥</button></div>
          <div className="places">{places.length ? places.map((place) => <article className="place" key={place.id}><div className="placeTop"><span className="placeIcon">{place.icon}</span><span className="tag">{place.category}</span></div><h3>{place.name}</h3><p>{place.description}</p><div className="placeFoot"><small>{place.price}</small><button className="save" onClick={() => toggleSaved(place.id)}>{saved.includes(place.id) ? "♥ Saved" : "♡ Save"}</button></div></article>) : <div className="empty">No matching listings. Try another search or category.</div>}</div>
          <p className="disclaimer">Important: these are category placeholders carried over from the original prototype, not verified business listings. Real business names, prices, locations and opening hours must be checked before publication.</p>
        </section>

        <section className="section pale" id="orientation"><div className="sectionTitle"><div><h2>Your first week in Nairobi</h2><p>A practical checklist to make settling in less stressful.</p></div></div><div className="two"><div className="panel"><h3>First-week checklist</h3><p>Use this list to plan your first few days.</p>{["Find an affordable grocery store","Locate a pharmacy and healthcare service","Identify nearby places to eat","Learn practical routes and transport options","Find laundry and household essentials","Save useful contacts and places"].map((item) => <label className="check" key={item}><input type="checkbox"/>{item}</label>)}</div><div className="panel"><h3>Ask the student community</h3><p>Share useful local knowledge. Community contributions will be reviewed before they appear publicly.</p><a className="button" href="mailto:hello@yourdomain.co.ke?subject=Student%20tip">Share a student tip</a></div></div></section>

        <section className="section" id="map"><div className="sectionTitle"><div><h2>Find your way around</h2><p>Check routes and distances before travelling.</p></div></div><div className="mapPanel"><div className="pin">📍</div><h3>USIU-Africa and the surrounding area</h3><p>Open Google Maps to explore nearby places and directions.</p><a className="textLink" href="https://www.google.com/maps/search/?api=1&query=USIU-Africa+Nairobi" target="_blank" rel="noreferrer">Open USIU-Africa in Google Maps ↗</a></div></section>

        <section className="section pale" id="business"><div className="businessBanner"><div><h2>Are you a local business?</h2><p>Reach students with a listing, student offer or sponsored placement.</p></div><a className="button" href="mailto:hello@yourdomain.co.ke?subject=Business%20partnership">Partner with us</a></div></section>
      </main>
      <footer><div><b>USIU OFF-CAMPUS GUIDE</b><p>Your guide to living, learning and exploring around USIU-Africa.</p></div><small>Public directory · Community-powered · Nairobi, Kenya</small></footer>
    </>
  );
}
