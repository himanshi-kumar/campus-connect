// import { useState } from 'react';
// import { events } from './data/events';
// import EventCard from './components/EventCard';

// const categories = ['All', 'Tech', 'Cultural', 'Sports'];     // change 1

// export default function App() {
//   console.log('app render');
//   const [search, setSearch] = useState('');
//   const [category, setCategory] = useState('All');            // change 2
//   const [registeredIds, setRegisteredIds] = useState([]);


//   const filtered = events.filter(                             // change 3
//     (e) =>
//       e.title.toLowerCase().includes(search.toLowerCase()) &&
//       (category === 'All' || e.category === category)
//   );

//   function toggleRegister(id) {
//   setRegisteredIds((prev) =>
//     prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
//   );
// }
//   return (
//     <main className='container'>
//       <h1>CampusConnect</h1>

//       <input
//         type='text'
//         placeholder='Search events...'
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         aria-label='Search events'
//       />

//       <div>                                                   {/* change 4 */}
//         {categories.map((c) => (
//           <button
//             key={c}
//             className={c === category ? 'chip active' : 'chip'}
//             onClick={() => setCategory(c)}
//           >
//             {c}
//           </button>
//         ))}
//       </div>

//       {filtered.length === 0 ? (
//         <p>No events found.</p>
//       ) : (
//         <section className='grid'>
//           {filtered.map((e) => (
//             <EventCard key={e.id} event={e}
//               isRegistered={registeredIds.includes(e.id)}
//               onToggle={toggleRegister}
//             />
//           ))}
//         </section>
//       )}
//     </main>
//   );
// }


// import { useState, useEffect } from 'react';

// export default function App() {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     console.log('Effect ran');
//   }, []);

//   console.log('Component rendered');

//   return <button onClick={() => setCount(count + 1)}>Clicked {count}</button>;
// }







// import Home from './pages/Home';

// export default function App() {
//   return <Home />;
// }




// import { Routes, Route, Link } from 'react-router-dom';
// import Home from './pages/Home';
// import EventDetails from './pages/EventDetails';
// import CreateEvent from './pages/CreateEvent';

// export default function App() {
//     return (
//         <>
//             <nav className="nav">
//                 <Link to="/">Home</Link>
//                 <Link to="/create">Create Event</Link>
//             </nav>

//             <Routes>
//                 <Route path="/" element={<Home />} />
//                 <Route path="/events/:id" element={<EventDetails />} />
//                 <Route path="/create" element={<CreateEvent />} />
//                 <Route
//                     path="*"
//                     element={
//                         <main className="container">
//                             <p>Page not found</p>
//                         </main>
//                     }
//                 />
//             </Routes>
//         </>
//     );
// }




import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import EventDetails from './pages/EventDetails';
import CreateEvent from './pages/CreateEvent';

export default function App() {
  return (
    <>
      <nav className='nav'>
        <Link to='/'>Home</Link>
        <Link to='/create'>Create Event</Link>
      </nav>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/events/:id' element={<EventDetails />} />
        <Route path='/create' element={<CreateEvent />} />
        <Route path='*' element={<main className='container'><p>Page not found</p></main>} />
      </Routes>
    </>
  );
}