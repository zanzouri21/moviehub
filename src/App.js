import logo from './logo.svg';
import './App.css';
import Navbarr from './components/Navbarr';
import Movielist from './components/Movielist';
import Filter from './components/Filter';
import Footer from './components/Footer';
import Hero from './components/Hero';
import React, { useState, useRef } from 'react';
import Herofoot from './components/Herofoot';
import Serieslist from './components/Serieslist';
import FilterSeries from './components/Filterseries';
import Carosell from './components/Carosell';
import Movies from './components/Movies';
import { Route, Routes } from 'react-router-dom';
import Series from './components/Series';
import Account from './components/Account';
import Navv from './components/Navv';


function App() {

const [movies, setMovies] = useState([


// .............action films


  {
    name: "Ong Bak",
    purl: "/ongbak.jpg",
    descrip: "A Thai martial arts film showcasing Tony Jaa's incredible fighting skills.",
    rate: "5",
    duration: "1h 40min",
    type: "action",
  trailer: "https://www.youtube.com/embed/YnDSDjfsHzA"
  },
  {
    name: "Venom",
    purl: "/venom.jpg",
    descrip: "A journalist becomes host to an alien symbiote that turns him into the antihero Venom.",
    rate: "4",
    duration: "1h 52min",
    type: "action",
  trailer: "https://www.youtube.com/embed/u9Mv98Gr5pY"
  },
  {
    name: "Triple Threat",
    purl: "/triplethreat.jpg",
    descrip: "An elite team must protect a wealthy heiress from international assassins.",
    rate: "3",
    duration: "1h 50min",
    type: "action",
  trailer: "https://www.youtube.com/embed/DovnHrIwfTY?t=62"
  },
  {
    name: "Avengement",
    purl: "/avengment.jpg",
    descrip: "A gritty British action movie about a jailed fighter seeking revenge.",
    rate: "4",
    duration: "1h 38min",
    type: "action",
  trailer: "https://www.youtube.com/embed/pUQzHB8hs_s"
  },
  {
    name: "Ip Man 1",
    purl: "/ipman.jpg",
    descrip: "The legendary martial artist Ip Man faces challenges during the Japanese occupation of China.",
    rate: "5",
    duration: "1h 45min",
    type: "action",
  trailer: "https://www.youtube.com/embed/RBYbqO_FUA4"
  },
  {
    name: "Boyka: Undisputed 4",
    purl: "/boyka.jpg",
    descrip: "The toughest fighter in the world seeks redemption through underground MMA fights.",
    rate: "4",
    duration: "1h 42min",
    type: "action",
  trailer: "https://www.youtube.com/embed/GJ0jF0zQH5Q"
  },
  {
    name: "The Raid",
    purl: "/theraid.jpg",
    descrip: "A SWAT team fights through a crime-infested apartment building in Indonesia.",
    rate: "5",
    duration: "1h 41min",
    type: "action",
    trend:"tt",
    trailer: "https://www.youtube.com/embed/m6Q7KnXpNOg"
  },
  {
    name: "21 Jump Street",
    purl: "/21jumpstreet.jpg",
    descrip: "Two cops go undercover at a high school to bust a drug ring, with hilarious results.",
    rate: "4",
    duration: "1h 50min",
    type: "action",
  trailer: "https://www.youtube.com/embed/RLoKtb4c4W0"
  },
  {
    name: "Ocean's Eleven",
    purl: "/oceaneleven.jpg",
    descrip: "Danny Ocean and his team plan an elaborate Las Vegas casino heist.",
    rate: "4",
    duration: "1h 56min",
    type: "action",
  trailer: "https://www.youtube.com/embed/imm6OR605UI"
  },
  {
  name: "Se7en",
  purl: "/se7en.jpg",
  descrip: "Two detectives hunt a serial killer who uses the seven deadly sins as his motive.",
  rate: "5",
  duration: "2h 7min",
  type: "action",
  trailer: "https://www.youtube.com/embed/znmZoVkCjpI"
},
{
  name: "Death Wish",
  purl: "/deathwish.jpg",
  descrip: "Bruce Willis stars as a man seeking vigilante justice after his family is attacked.",
  rate: "4",
  duration: "1h 46min",
  type: "action",
  trailer: "https://www.youtube.com/embed/ewR5cZ6H3Z8"
},
{
  name: "Die Hard",
  purl: "/diehard.jpg",
  descrip: "John McClane fights terrorists who take hostages in a Los Angeles skyscraper.",
  rate: "5",
  duration: "2h 12min",
  type: "action",
  trailer: "https://www.youtube.com/embed/jaJuwKCmJbY"
},
{
  name: "The Dark Knight",
  purl: "/darkknight.jpg",
  descrip: "Batman faces the Joker in a battle for Gotham's soul.",
  rate: "5",
  duration: "2h 32min",
  type: "action",
  trailer: "https://www.youtube.com/embed/EXeTwQWrcwY"
},
{
  name: "Leon: The Professional",
  purl: "/leon.jpg",
  descrip: "A hitman forms an unlikely bond with a young girl seeking revenge.",
  rate: "5",
  duration: "1h 50min",
  type: "crime",
  trend:"tt",
  trailer: "https://www.youtube.com/embed/jawVxq1Iyl0"
},
{
  name: "2 Guns",
  purl: "/2guns.jpg",
  descrip: "Two undercover agents unknowingly work against each other in a criminal investigation.",
  rate: "3",
  duration: "1h 49min",
  type: "action",
  trailer: "https://www.youtube.com/embed/dVNe3RK2fgI"
},
{
  name: "Death Race",
  purl: "/deathrace.jpg",
  descrip: "Prison inmates compete in a deadly car race for freedom.",
  rate: "4",
  duration: "1h 56min",
  type: "action",
  trailer: "https://www.youtube.com/embed/BnXQnqC0mEI"
},
{
  name: "Transporter 3",
  purl: "/transporter3.jpg",
  descrip: "Frank Martin must transport a package under life-threatening circumstances.",
  rate: "4",
  duration: "1h 44min",
  type: "action",
  trailer: "https://www.youtube.com/embed/p8e2qjvG4cQ"
},
{
  name: "2 Fast 2 Furious",
  purl: "/2fastfurious.jpg",
  descrip: "Street racers get entangled with law enforcement and criminals.",
  rate: "4",
  duration: "1h 47min",
  type: "action",
  trailer: "https://www.youtube.com/embed/F_VIM03DXWI"
},
{
  name: "The Expendables 2",
  purl: "/expandebles.jpg",
  descrip: "A team of elite mercenaries takes on a dangerous arms dealer.",
  rate: "4",
  duration: "1h 42min",
  type: "action",
  trailer: "https://www.youtube.com/embed/ipinFQ0Q9o0"
},
{
  name: "Inglourious Basterds",
  purl: "/ingluriousbatrd.jpg",
  descrip: "A group of Jewish soldiers plot to assassinate Nazi leaders in WWII.",
  rate: "5",
  duration: "2h 33min",
  type: "action",
  trailer: "https://www.youtube.com/embed/KnrRy6kSFF0"
},
{
  name: "Sicario 2018",
  purl: "/sicario.jpg",
  descrip: "An FBI agent is enlisted to aid in the escalating war against drugs at the US-Mexico border.",
  rate: "4",
  duration: "2h 1min",
  type: "action",
  trailer: "https://www.youtube.com/embed/YlVM6XQJrTg"
},
{
  name: "Ballerina",
  purl: "/ballerina.jpg",
  descrip: "An animated tale of a young girl chasing her dream of becoming a ballerina.",
  rate: "4",
  duration: "1h 30min",
  type: "animation",
  trend:"tt",
  trailer: "https://www.youtube.com/embed/3WzK1jdgH2M"
},
{
  name: "Django 2012",
  purl: "/django.jpg",
  descrip: "A freed slave sets out to rescue his wife from a brutal plantation owner.",
  rate: "5",
  duration: "2h 45min",
  type: "action",
  trailer: "https://www.youtube.com/embed/eUdM9vrCbow"
},
{
  name: "Mission Impossible 1996",
  purl: "/missionimpo.jpg",
  descrip: "Ethan Hunt becomes framed for the deaths of his team and must clear his name.",
  rate: "5",
  duration: "1h 50min",
  type: "action",
  trailer: "https://www.youtube.com/embed/Ohws8y572KE"
},
{
  name: "The Equalizer 2014",
  purl: "/equalizer.jpg",
  descrip: "A retired black-ops operative helps those in danger with his unique skills.",
  rate: "4",
  duration: "2h 12min",
  type: "action",
  trailer: "https://www.youtube.com/embed/VjctHUEmutw"
},
{
  name: "Training Day 2001",
  purl: "/trainday.jpg",
  descrip: "A rookie cop spends a day with a corrupt detective in Los Angeles.",
  rate: "5",
  duration: "2h 0min",
  type: "action",
  trailer: "https://www.youtube.com/embed/DXP8J4b0f9M"
},
{
  name: "John Wick 2014",
  purl: "/johnwick.jpg",
  descrip: "A retired hitman comes out of retirement to avenge his dog and fight the underworld.",
  rate: "5",
  duration: "1h 41min",
  type: "action",
  trailer: "https://www.youtube.com/embed/2AUmvWm5ZDQ"
},











// .............comedie films

{
  name: "The Hangover",
  purl: "https://image.tmdb.org/t/p/w500/uluhlXubGu1VxU63X9VHCLWDAYP.jpg",
  descrip: "Three friends wake up after a wild bachelor party in Las Vegas with no memory of the night.",
  rate: "5",
  duration: "1h 40min",
  type: "comedie",
  trailer: "https://www.youtube.com/embed/tcdUhdOlz9M"
},
{
  name: "Superbad",
  purl: "https://image.tmdb.org/t/p/w500/ek8e8txUyUwd2BNqj6lFEerJfbq.jpg",
  descrip: "Two teenagers try to enjoy one last party before graduating high school.",
  rate: "4",
  duration: "1h 53min",
  type: "comedie",
  trailer: "https://www.youtube.com/embed/4eaZ_48ZYog"
},
{
  name: "Step Brothers",
  purl: "https://i.ebayimg.com/00/s/MTYwMFgxMDY2/z/ZFkAAOSwfCVkxiu8/$_57.JPG?set_id=880000500F",
  descrip: "Two immature adults become stepbrothers and compete for attention at home.",
  rate: "4",
  duration: "1h 38min",
  type: "comedie",
  trailer: "https://www.youtube.com/embed/CewglxElBK0"
},
{
  name: "We're the Millers",
  purl: "https://m.media-amazon.com/images/M/MV5BNDQ0NWI1ZGEtY2NlMy00MWYyLTk4NGEtMTY5MmQ4YTcyY2E0XkEyXkFqcGc@._V1_.jpg",
  descrip: "A fake family is formed to smuggle drugs across the border with hilarious consequences.",
  rate: "4",
  duration: "1h 50min",
  type: "comedie",
  trailer: "https://www.youtube.com/embed/0Vsy5KzsieQ"
},
{
  name: "The Mask",
  purl: "https://fr.web.img6.acsta.net/medias/nmedia/18/64/88/83/19255620.jpg",
  descrip: "A shy bank clerk discovers a magical mask that transforms him into a wild cartoonish hero.",
  rate: "5",
  duration: "1h 41min",
  type: "comedie",
  trend:"tt",
  trailer: "https://www.youtube.com/embed/hOqVRwGVUkA"
},
{
  name: "Dumb and Dumber",
  purl: "https://image.tmdb.org/t/p/w500/4LdpBXiCyGKkR8FGHgjKlphrfUc.jpg",
  descrip: "Two incredibly foolish friends go on a cross-country trip full of absurd situations.",
  rate: "4",
  duration: "1h 47min",
  type: "comedie",
  trailer: "https://www.youtube.com/embed/l13yPhimE3o"
},
{
  name: "Ace Ventura",
  purl: "https://m.media-amazon.com/images/M/MV5BYjA5Y2VjNjItZThlMi00OTgwLTgxODctM2E3MmM5ZmJjNDBiXkEyXkFqcGc@._V1_.jpg",
  descrip: "An eccentric pet detective searches for a missing dolphin mascot.",
  rate: "4",
  duration: "1h 26min",
  type: "comedie",
  trailer: "https://www.youtube.com/embed/bKxodgpyGec"
},
{
  name: "Rush Hour",
  purl: "https://cdng.europosters.eu/pod_public/1300/262768.jpg",
  descrip: "A Hong Kong cop teams up with a loud LAPD detective to rescue a kidnapped girl.",
  rate: "5",
  duration: "1h 38min",
  type: "comedie",
  trend:"tt",
  trailer: "https://www.youtube.com/embed/JMiFsFQcFLE"
},
{
  name: "Johnny English",
  purl: "https://m.media-amazon.com/images/M/MV5BYjNhMTRlYWMtNGQzZS00OGFmLTlhOGUtODZlMDY4YzNlZDYwXkEyXkFqcGc@._V1_.jpg",
  descrip: "A clumsy secret agent accidentally becomes Britain's only hope.",
  rate: "3",
  duration: "1h 29min",
  type: "comedie",
  trailer: "https://www.youtube.com/embed/5rbw0JZ3dLM"
},
{
  name: "Mr. Bean's Holiday",
  purl: "https://m.media-amazon.com/images/M/MV5BYjJiMmNlNGItOGQyOC00ZDczLWEzODYtYmM2MTE1YTczYzA0XkEyXkFqcGc@._V1_.jpg",
  descrip: "Mr. Bean travels across France causing chaos everywhere he goes.",
  rate: "4",
  duration: "1h 30min",
  type: "comedie",
  trailer: "https://www.youtube.com/embed/hS_U0BFwqEo"
},
{
  name: "Home Alone",
  purl: "https://image.tmdb.org/t/p/w500/9wSbe4CwObACCQvaUVhWQyLR5Vz.jpg",
  descrip: "A young boy defends his home from burglars after being left alone at Christmas.",
  rate: "5",
  duration: "1h 43min",
  type: "comedie",
  trailer: "https://www.youtube.com/embed/jEDaVHmw7r4"
},
{
  name: "Mean Girls",
  purl: "https://image.tmdb.org/t/p/original/alKvY5LuVcXraRBfi5UtVV8Ii6Y.jpg",
  descrip: "A teenage girl navigates the complicated social hierarchy of high school.",
  rate: "4",
  duration: "1h 37min",
  type: "comedie",
  trailer: "https://www.youtube.com/embed/oDU84nmSDZY"
},
{
  name: "Night at the Museum",
  purl: "https://m.media-amazon.com/images/M/MV5BNGMyYjYyZDAtNzRiZC00ZjRkLTkwYjktODkxODQzNTFiMTVmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
  descrip: "Museum exhibits magically come to life during a night guard's shift.",
  rate: "4",
  duration: "1h 48min",
  type: "comedie",
  trailer: "https://www.youtube.com/embed/vWUbrRAxvjI"
},
{
  name: "Get Smart",
  purl: "https://m.media-amazon.com/images/M/MV5BMTY0NzQ4MDU0NV5BMl5BanBnXkFtZTcwMzA2NzQ2MQ@@._V1_FMjpg_UX1000_.jpg",
  descrip: "An awkward analyst becomes a secret agent to stop an evil organization.",
  rate: "3",
  duration: "1h 50min",
  type: "comedie",
  trailer: "https://www.youtube.com/embed/6uXG9jZq3n0"
},
{
  name: "The Nice Guys",
  purl: "https://image.tmdb.org/t/p/w500/clq4So9spa9cXk3MZy2iMdqkxP2.jpg",
  descrip: "Two mismatched detectives investigate a mysterious case in 1970s Los Angeles.",
  rate: "4",
  duration: "1h 56min",
  type: "comedie",
  trailer: "https://www.youtube.com/embed/GQR5zsLHbYw"
},












// .............horror films


{
  name: "The Conjuring",
  purl: "https://image.tmdb.org/t/p/w500/wVYREutTvI2tmxr6ujrHT704wGF.jpg",
  descrip: "Paranormal investigators Ed and Lorraine Warren work to help a family terrorized by a dark presence.",
  rate: "5",
  duration: "1h 52min",
  type: "horror",
  trailer: "https://www.youtube.com/embed/k10ETZ41q5o"
},
{
  name: "The Conjuring 2",
  purl: "https://image.tmdb.org/t/p/w500/zEqyD0SBt6HL7W9JQoWwtd5Do1T.jpg",
  descrip: "The Warrens travel to England to help a family haunted by a poltergeist.",
  rate: "4",
  duration: "2h 14min",
  type: "horror",
  trailer: "https://www.youtube.com/embed/VFsmuRPClr4"
},
{
  name: "Insidious",
  purl: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
  descrip: "A family seeks help after their son falls into a mysterious coma and becomes a vessel for ghosts.",
  rate: "4",
  duration: "1h 43min",
  type: "horror",
  trailer: "https://www.youtube.com/embed/zuZnRUcoWos"
},
{
  name: "Insidious Chapter 2",
  purl: "https://m.media-amazon.com/images/M/MV5BMTg0OTA5ODIxNF5BMl5BanBnXkFtZTcwNTUzNDg4OQ@@._V1_FMjpg_UX1000_.jpg",
  descrip: "The haunted Lambert family seeks to uncover the mysterious childhood secret.",
  rate: "4",
  duration: "1h 46min",
  type: "horror",
  trailer: "https://www.youtube.com/embed/fBbi4NeebAk"
},
{
  name: "The Nun",
  purl: "https://image.tmdb.org/t/p/w500/sFC1ElvoKGdHJIWRpNB3xWJ9lJA.jpg",
  descrip: "A priest and a novice investigate the suicide of a nun in Romania.",
  rate: "3",
  duration: "1h 36min",
  type: "horror",
  trend:"tt",
  trailer: "https://www.youtube.com/embed/pzD9zGcUNrw"
},
{
  name: "Annabelle",
  purl: "https://wallpapercave.com/wp/wp1994823.jpg",
  descrip: "A possessed doll unleashes terror on a young couple expecting a baby.",
  rate: "3",
  duration: "1h 39min",
  type: "horror",
  trailer: "https://www.youtube.com/embed/paFgQNPGlsg"
},
{
  name: "It",
  purl: "https://image.tmdb.org/t/p/w500/9E2y5Q7WlCVNEhP5GiVTjhEhx1o.jpg",
  descrip: "A group of kids face a terrifying clown that feeds on fear.",
  rate: "5",
  duration: "2h 15min",
  type: "horror",
  imag:"https://i.pinimg.com/736x/86/27/76/8627763b442986118a5fb7256a010bc4.jpg",
  trailer: "https://www.youtube.com/embed/xKJmEC5ieOk"
},
{
  name: "It Chapter Two",
  purl: "https://image.tmdb.org/t/p/w500/zfE0R94v1E8cuKAerbskfD3VfUt.jpg",
  descrip: "The Losers Club reunites years later to destroy Pennywise once and for all.",
  rate: "4",
  duration: "2h 49min",
  type: "horror",
  trailer: "https://www.youtube.com/embed/xhJ5P7Up3jA"
},
{
  name: "The Exorcist",
  purl: "https://image.tmdb.org/t/p/w500/5x0CeVHJI8tcDx8tUUwYHQSNILq.jpg",
  descrip: "A young girl becomes possessed by a demonic entity.",
  rate: "5",
  duration: "2h 2min",
  type: "horror",
  trailer: "https://www.youtube.com/embed/YDGw1MTEe9k"
},
{
  name: "Hereditary",
  purl: "https://image.tmdb.org/t/p/w500/lHV8HHlhwNup2VbpiACtlKzaGIQ.jpg",
  descrip: "A grieving family is haunted by tragic and disturbing occurrences.",
  rate: "4",
  duration: "2h 7min",
  type: "horror",
  trailer: "https://www.youtube.com/embed/V6wWKNij_1M"
},
{
  name: "The Ring",
  purl: "https://www.originalfilmart.co.uk/cdn/shop/products/the_ring_2002_original_film_art_5000x.jpg?v=1566293168",
  descrip: "A cursed videotape causes anyone who watches it to die seven days later.",
  rate: "4",
  duration: "1h 55min",
  type: "horror",
  trailer: "https://www.youtube.com/embed/mXk5vmBH_tk"
},
{
  name: "A Quiet Place",
  purl: "https://image.tmdb.org/t/p/w500/nAU74GmpUk7t5iklEp3bufwDq4n.jpg",
  descrip: "A family must live in silence while hiding from creatures that hunt by sound.",
  rate: "5",
  duration: "1h 30min",
  type: "horror",
  trailer: "https://www.youtube.com/embed/WR7cc5t7tv8"
},
{
  name: "The Descent",
  purl: "https://m.media-amazon.com/images/M/MV5BMjA5NzQ1NTgwNV5BMl5BanBnXkFtZTcwNjUxMzUzMw@@._V1_FMjpg_UX1000_.jpg",
  descrip: "A group of women explore a cave system and encounter terrifying creatures.",
  rate: "4",
  duration: "1h 39min",
  type: "horror",
  trailer: "https://www.youtube.com/embed/CSYg7Z1KS_I"
},
{
  name: "The Babadook",
  purl: "https://image.tmdb.org/t/p/original/qt3fqapeo94TfvMyld8P7gkpXLz.jpg",
  descrip: "A widowed mother and her son are haunted by a sinister presence.",
  rate: "4",
  duration: "1h 34min",
  type: "horror",
  trailer: "https://www.youtube.com/embed/k5WQZzDRVtw"
},
{
  name: "Sinister",
  purl: "https://m.media-amazon.com/images/M/MV5BMjI5MTg1Njg0Ml5BMl5BanBnXkFtZTcwNzg2Mjc4Nw@@._V1_FMjpg_UX1000_.jpg",
  descrip: "A true-crime writer discovers disturbing home videos in his new house.",
  rate: "4",
  duration: "1h 50min",
  type: "horror",
  trailer: "https://www.youtube.com/embed/_kbQAJR9YWQ"
},
{
  name: "The Texas Chainsaw Massacre",
  purl: "https://image.tmdb.org/t/p/w500/6U9CPeD8obHzweikFhiLhpc7YBT.jpg",
  descrip: "A group of friends encounter a family of cannibals in rural Texas.",
  rate: "4",
  duration: "1h 23min",
  type: "horror",
  trailer: "https://www.youtube.com/embed/janre4HxsX4"
},
{
  name: "Paranormal Activity",
  purl: "https://m.media-amazon.com/images/M/MV5BMjY1NjcxODQ4MV5BMl5BanBnXkFtZTcwMzUxNjM4Mg@@._V1_FMjpg_UX1000_.jpg",
  descrip: "A couple is haunted by a supernatural presence captured on home cameras.",
  rate: "4",
  duration: "1h 26min",
  type: "horror",
  trailer: "https://www.youtube.com/embed/F_UxLEqd074"
},
{
  name: "The Grudge",
  purl: "https://m.media-amazon.com/images/M/MV5BMjIxODg1Nzc3NF5BMl5BanBnXkFtZTcwMjM0MjEzMw@@._V1_FMjpg_UX1000_.jpg",
  descrip: "A curse spreads to anyone who enters a haunted house.",
  rate: "3",
  duration: "1h 31min",
  type: "horror",
  trailer: "https://www.youtube.com/embed/ZgkdUQ1jKjY"
}



]);




const [series, setSeries] = useState([

// .............action series


{
  name: "Prison Break",
  purl: "https://image.tmdb.org/t/p/w500/5E1BhkCgjLBlqx557Z5yzcN0i88.jpg",
  descrip: "A man deliberately gets imprisoned to help his brother escape death row.",
  rate: "5",
  duration: "5 seasons",
  type: "action",
  trailer: "https://www.youtube.com/embed/AL9zLctDJaU"
},
{
  name: "24",
  purl: "https://www.arthipo.com/image/cache/catalog/poster/series/1-1148/pseri64-24-poster-825x1100.webp",
  descrip: "Agent Jack Bauer races against time to stop terrorist attacks.",
  rate: "5",
  duration: "9 seasons",
  type: "action",
  trailer: "https://www.youtube.com/embed/6vxrJ5nYzq8"
},
{
  name: "Jack Ryan",
  purl: "https://i.ebayimg.com/images/g/vhAAAOSwwwFmdByW/s-l400.jpg",
  descrip: "CIA analyst Jack Ryan uncovers a global terrorist plot.",
  rate: "4",
  duration: "4 seasons",
  type: "action",
  trailer: "https://www.youtube.com/embed/1KsyZF590NM"
},
{
  name: "Reacher",
  purl: "https://image.tmdb.org/t/p/w500/jFuH0md41x5mB4qj5344mSmtHrO.jpg",
  descrip: "A former military policeman investigates dangerous conspiracies.",
  rate: "5",
  duration: "2 seasons",
  type: "action",
  trailer: "https://www.youtube.com/embed/GSycMV-_Csw"
},
{
  name: "Vikings",
  purl: "https://image.tmdb.org/t/p/w500/bQLrHIRNEkE3PdIWQrZHynQZazu.jpg",
  descrip: "The legendary Viking Ragnar Lothbrok rises to power.",
  rate: "5",
  duration: "6 seasons",
  type: "action",
  trailer: "https://www.youtube.com/embed/9GgxinPwAGc"
},
{
  name: "The Witcher",
  purl: "https://image.tmdb.org/t/p/w500/7vjaCdMw15FEbXyLQTVa04URsPm.jpg",
  descrip: "A monster hunter struggles to find his place in a brutal fantasy world.",
  rate: "4",
  duration: "3 seasons",
  type: "action",
  trailer: "https://www.youtube.com/embed/ndl1W4ltcmg"
},
{
  name: "Arrow",
  purl: "https://image.tmdb.org/t/p/w500/gKG5QGz5Ngf8fgWpBsWtlg5L2SF.jpg",
  descrip: "A billionaire becomes a masked vigilante protecting Star City.",
  rate: "4",
  duration: "8 seasons",
  type: "action",
  trailer: "https://www.youtube.com/embed/XQS7JkQmlx8"
},
{
  name: "Daredevil",
  purl: "https://image.tmdb.org/t/p/w500/QWbPaDxiB6LW2LjASknzYBvjMj.jpg",
  descrip: "A blind lawyer fights crime at night as Daredevil.",
  rate: "5",
  duration: "3 seasons",
  type: "action",
  trailer: "https://www.youtube.com/embed/jAy6NJ_D5vU"
},
{
  name: "The Punisher",
  purl: "https://m.media-amazon.com/images/M/MV5BMjI5NjcwMTQxMV5BMl5BanBnXkFtZTcwODg5ODkwNQ@@._V1_.jpg",
  descrip: "Frank Castle seeks revenge against criminals.",
  rate: "5",
  duration: "2 seasons",
  type: "action",
  trailer: "https://www.youtube.com/embed/lIY6zFL95hE"
},
{
  name: "Money Heist",
  purl: "https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg",
  descrip: "A criminal mastermind plans the biggest heist in history.",
  rate: "5",
  duration: "5 seasons",
  type: "action",
  trend:"tt",
    trailer: "https://www.youtube.com/embed/_InqQJRqGW4"
},
{
  name: "The Mandalorian",
  purl: "https://image.tmdb.org/t/p/w500/sWgBv7LV2PRoQgkxwlibdGXKz1S.jpg",
  descrip: "A lone bounty hunter travels through the outer reaches of the galaxy.",
  rate: "5",
  duration: "3 seasons",
  type: "action",
  trailer: "https://www.youtube.com/embed/aOC8E8z_ifw"
},
{
  name: "Peaky Blinders",
  purl: "https://image.tmdb.org/t/p/w500/vUUqzWa2LnHIVqkaKVlVGkVcZIW.jpg",
  descrip: "A gangster family rises to power in post-war England.",
  rate: "5",
  duration: "6 seasons",
  type: "action",
  trailer: "https://www.youtube.com/embed/oVzVdvGIC7U"
},
{
  name: "Breaking Bad",
  purl: "https://m.media-amazon.com/images/I/812BhXzap+L.jpg",
  descrip: "A high school chemistry teacher turns to making meth after a cancer diagnosis.",
  rate: "5",
  duration: "5 seasons",
  type: "action",
    trailer: "https://www.youtube.com/embed/HhesaQXLuRY"
},
{
  name: "The Boys",
  purl: "https://image.tmdb.org/t/p/w500/stTEycfG9928HYGEISBFaG1ngjM.jpg",
  descrip: "A group fights corrupt superheroes abusing their powers.",
  rate: "5",
  duration: "4 seasons",
  type: "action",
  trailer: "https://www.youtube.com/embed/MASkjnjQwI0"
},
{
  name: "Banshee",
  purl: "https://lh5.googleusercontent.com/proxy/SeoEkSFRXUrY6V8X2ZgOO0LrFRU96eVmKq6Lr_iJ_VaB_mLzC0ORxhKaM841NBQy5iKKQZ4IDZgck4DUnaCUVIozq7T1zH_Tum47l5AjGG2OtLo",
  descrip: "An ex-con assumes the identity of a small town sheriff.",
  rate: "5",
  duration: "4 seasons",
  type: "action",
  trailer: "https://www.youtube.com/embed/VI7haj7HTCA"
},
{
  name: "Strike Back",
  purl: "https://i.pinimg.com/736x/de/5f/b6/de5fb65501ad9944453bf2eb86d4c025.jpg",
  descrip: "Elite soldiers fight terrorism around the world.",
  rate: "4",
  duration: "8 seasons",
  type: "action",
  trailer: "https://www.youtube.com/embed/qU8tV9Xy5wA"
},
{
  name: "The Last Kingdom",
  purl: "https://image.tmdb.org/t/p/original/8eJf0hxgIhE6QSxbtuNCekTddy1.jpg",
  descrip: "A warrior fights to reclaim his ancestral lands.",
  rate: "5",
  duration: "5 seasons",
  type: "action",
  trailer: "https://www.youtube.com/embed/WxPApTGWwas"
},
{
  name: "Into the Badlands",
  purl: "https://media-cache.cinematerial.com/p/500x/28zqm86p/into-the-badlands-movie-poster.jpg?v=1720197291",
  descrip: "A warrior and a boy journey through a feudal future.",
  rate: "4",
  duration: "3 seasons",
  type: "action",
  trailer: "https://www.youtube.com/embed/5KyHy4KRvIc"
}
,
















// .............comedie series

{
  name: "Friends",
  purl: "https://image.tmdb.org/t/p/w500/2koX1xLkpTQM4IZebYvKysFW1Nh.jpg",
  descrip: "Follows the lives of six friends living in New York.",
  rate: "5",
  duration: "10 seasons",
  type: "comedie",
  trend:"tt",
    trailer: "https://www.youtube.com/embed/RasWhgd4vao"
},
{
  name: "Brooklyn Nine-Nine",
  purl: "https://image.tmdb.org/t/p/w500/hgRMSOt7a1b8qyQR68vUixJPang.jpg",
  descrip: "Comedy about detectives working in a New York police precinct.",
  rate: "5",
  duration: "8 seasons",
  type: "comedie",
  trailer: "https://www.youtube.com/embed/0GbqnpXgBzI"
},
{
  name: "The Office",
  purl: "https://image.tmdb.org/t/p/w500/7DJKHzAi83BmQrWLrYYOqcoKfhR.jpg",
  descrip: "A mockumentary about office workers at Dunder Mifflin.",
  rate: "5",
  duration: "9 seasons",
  type: "comedie",
  trailer: "https://www.youtube.com/embed/8DvywoWv6fI"
},
{
  name: "How I Met Your Mother",
  purl: "https://www.tallengestore.com/cdn/shop/products/HowIMetYourMother-ClassicTVShowPoster6_9f036955-fdf1-479d-b709-0ed93d542fe5.jpg?v=1596545743",
  descrip: "A father tells his children the story of how he met their mother.",
  rate: "5",
  duration: "9 seasons",
  type: "comedie",
  trailer: "https://www.youtube.com/embed/9n1GkI_Qbjo"
},
{
  name: "The Big Bang Theory",
  purl: "https://image.tmdb.org/t/p/w500/ooBGRQBdbGzBxAVfExiO8r7kloA.jpg",
  descrip: "Four nerdy scientists struggle with social life.",
  rate: "5",
  duration: "12 seasons",
  type: "comedie",
  trailer: "https://www.youtube.com/embed/Wn_6JUuAlkg"
},
{
  name: "Two and a Half Men",
  purl: "https://image.tmdb.org/t/p/w500/A9QDK4OWpv41W27kCv0LXe30k9S.jpg",
  descrip: "A bachelor and his divorced brother raise a young boy.",
  rate: "4",
  duration: "12 seasons",
  type: "comedie",
  trailer: "https://www.youtube.com/embed/LXb3EKWsInQ"
},
{
  name: "Modern Family",
  purl: "https://postercinema.eu/cdn/shop/files/modern-family_6725b885.jpg?v=1728926324",
  descrip: "A mockumentary about a large and chaotic family.",
  rate: "5",
  duration: "11 seasons",
  type: "comedie",
  trailer: "https://www.youtube.com/embed/9LdCkhE0PpA"
},
{
  name: "Ted Lasso",
  purl: "https://image.tmdb.org/t/p/w500/5fhZdwP1DVJ0FyVH6vrFdHwpXIn.jpg",
  descrip: "An American football coach manages a British soccer team.",
  rate: "5",
  duration: "3 seasons",
  type: "comedie",
  trailer: "https://www.youtube.com/embed/m0N0zrLTfYs"
},
{
  name: "Community",
  purl: "https://image.tmdb.org/t/p/w500/3KUjDt8XY7w2Ku70UE0SECmv1zP.jpg",
  descrip: "Students form an unlikely friendship at community college.",
  rate: "4",
  duration: "6 seasons",
  type: "comedie",
  trailer: "https://www.youtube.com/embed/66_0DN5r6LM"
},
{
  name: "Mr Bean",
  purl: "https://www.originalfilmart.com/cdn/shop/products/bean_1997_original_film_art_34530ab4-02a4-4fd5-9eb8-3e69d80738f1_5000x.jpg?v=1611881579",
  descrip: "The silent misadventures of the awkward Mr Bean.",
  rate: "5",
  duration: "2 seasons",
  type: "comedie",
  trailer: "https://www.youtube.com/embed/5UwdO2pQTrA"
},
{
  name: "Arrested Development",
  purl: "https://image.tmdb.org/t/p/original/p4r4RD7RsNcJVoz0H6z3dBoTBtW.jpg",
  descrip: "A dysfunctional wealthy family loses everything.",
  rate: "4",
  duration: "5 seasons",
  type: "comedie",
  trailer: "https://www.youtube.com/embed/4FZ42lWgTt0"
},
{
  name: "Silicon Valley",
  purl: "https://i.etsystatic.com/7553407/r/il/22c5e1/6002030285/il_fullxfull.6002030285_gmjp.jpg",
  descrip: "Programmers try to build a startup in Silicon Valley.",
  rate: "4",
  duration: "6 seasons",
  type: "comedie",
  trailer: "https://www.youtube.com/embed/Gz5aIPmJ5cw"
},
{
  name: "Scrubs",
  purl: "https://pixeldemonmg.co.uk/cdn/shop/files/scrubs-movie-poster_96dd8b53-314e-4797-a6d8-bbe0aafcbb5b.jpg?v=1727034879&width=1214",
  descrip: "A comedic look at life in a hospital.",
  rate: "4",
  duration: "9 seasons",
  type: "comedie",
  trailer: "https://www.youtube.com/embed/BDU6z1TzK38"
},
{
  name: "The IT Crowd",
  purl: "https://m.media-amazon.com/images/M/MV5BNzkwNjJhZWYtZTRiNi00YWYzLTg3MzMtN2Y3OTllZmFmYTg0XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
  descrip: "IT technicians struggle with ridiculous office situations.",
  rate: "4",
  duration: "4 seasons",
  type: "comedie",
  trailer: "https://www.youtube.com/embed/fz9kCEpHf0c"
},
{
  name: "Young Sheldon",
  purl: "https://preview.redd.it/young-sheldon-season-seven-poster-v0-pkb1lnykwedc1.jpeg?width=1080&crop=smart&auto=webp&s=38c30e026d8e956eacdd4ffec64bb21da81d7f0e",
  descrip: "The childhood story of genius Sheldon Cooper.",
  rate: "4",
  duration: "7 seasons",
  type: "comedie",
  trailer: "https://www.youtube.com/embed/1Xzjs1hSL68"
}
,












// .............horror series

{
  name: "The Walking Dead",
  purl: "https://image.tmdb.org/t/p/w500/rqeYMLryjcawh2JeRpCVUDXYM5b.jpg",
  descrip: "Survivors struggle to stay alive in a zombie apocalypse.",
  rate: "5",
  duration: "11 seasons",
  type: "horror",
  trend:"tt",
  trailer: "https://www.youtube.com/embed/sfAc2U20uyg"
},
{
  name: "Stranger Things",
  purl: "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",
  descrip: "Kids uncover supernatural mysteries in their small town.",
  rate: "5",
  duration: "4 seasons",
  type: "horror",
  trend:"tt",
  trailer: "https://www.youtube.com/embed/b9EkMc79ZSU"
},
{
  name: "The Haunting of Hill House",
  purl: "https://m.media-amazon.com/images/M/MV5BMTU4NzA4MDEwNF5BMl5BanBnXkFtZTgwMTQxODYzNjM@._V1_.jpg",
  descrip: "A family confronts terrifying memories of their haunted house.",
  rate: "5",
  duration: "1 season",
  type: "horror",
  trailer: "https://www.youtube.com/embed/VQb3L2vVd1M"
},

{
  name: "American Horror Story",
  purl: "https://image.tmdb.org/t/p/w500/oKIBhzZzDX07SoE2bOLhq2EE8rf.jpg",
  descrip: "Each season tells a different terrifying story.",
  rate: "4",
  duration: "12 seasons",
  type: "horror",
  trailer: "https://www.youtube.com/embed/QDF4d7dqVb8"
},
{
  name: "Penny Dreadful",
  purl: "https://i.pinimg.com/736x/02/4c/0f/024c0fa368ecae1ebd3e61738f8ce8a2.jpg",
  descrip: "Classic horror characters collide in Victorian London.",
  rate: "4",
  duration: "3 seasons",
  type: "horror",
  trailer: "https://www.youtube.com/embed/muEbk3R1A78"
},
{
  name: "The Strain",
  purl: "https://m.media-amazon.com/images/M/MV5BYzlmNWU4OTMtMDY0My00MTI0LWFhNWItNzU0OGJhNWI0MDI3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
  descrip: "A deadly vampire virus spreads through New York.",
  rate: "4",
  duration: "4 seasons",
  type: "horror",
  trailer: "https://www.youtube.com/embed/p7o1hXwPzVs"
},
{
  name: "Marianne",
  purl: "https://lh4.googleusercontent.com/proxy/6G74Ycv-_IUIY5Eh7tti5gE_HorRhrcOnDwZ--QgLVVVn2caP-szZpzFGTsUfRTogR0YYkzr_qMnslzdnqkZPYEfdU6z2Aq1rlgqpEv1kmroNW8",
  descrip: "A horror writer realizes her fictional demon is real.",
  rate: "4",
  duration: "1 season",
  type: "horror",
  trailer: "https://www.youtube.com/embed/jn7OnbmsVjA"
},
{
  name: "Archive 81",
  purl: "https://m.media-amazon.com/images/M/MV5BYjMzOTk2NzktNzYxNy00YTY4LTg1NTgtYWY5NmIzNzdiMzllXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
  descrip: "An archivist uncovers disturbing supernatural footage.",
  rate: "4",
  duration: "1 season",
  type: "horror",
  trailer: "https://www.youtube.com/embed/Xu8Kf3FC1TM"
},
{
  name: "From",
  purl: "https://image.tmdb.org/t/p/original/cjXLrg4R7FRPFafvuQ3SSznQOd9.jpg",
  descrip: "A mysterious town traps anyone who enters it.",
  rate: "4",
  duration: "2 seasons",
  type: "horror",
  trailer: "https://www.youtube.com/embed/J3hPyyHMrS8"
},
{
  name: "Scream",
  purl: "https://i.pinimg.com/736x/2a/fb/20/2afb20766b1b404a463e79f6c8fb0091.jpg",
  descrip: "A masked killer terrorizes a group of teenagers.",
  rate: "3",
  duration: "3 seasons",
  type: "horror",
  trailer: "https://www.youtube.com/embed/vL6MG9VLk0o"
},
{
  name: "The Terror",
  purl: "https://image.tmdb.org/t/p/original/kPy6ETFTAkA7lzm406O3NRG2V9K.jpg",
  descrip: "A doomed Arctic expedition faces supernatural horror.",
  rate: "4",
  duration: "2 seasons",
  type: "horror",
  trailer: "https://www.youtube.com/embed/2-Dhj3UuHjA"
}



  
]);







const [trend, setTrend] = useState([
 {
    name: "Peaky Blinders",
    purl: "https://image.tmdb.org/t/p/w500/vUUqzWa2LnHIVqkaKVlVGkVcZIW.jpg",
    descrip: "A gangster family rises to power in post-war England.",
    rate: "5",
    duration: "6 seasons",
    type: "action",
    trend:"tt",
    genre:"serie",
    imag:"https://4kwallpapers.com/images/wallpapers/peaky-blinders-tv-3840x2160-14931.jpg",
    trailer: "https://www.youtube.com/embed/lcvUGs3xaDM"
  },
  {
    name: "The Walking Dead",
    purl: "https://image.tmdb.org/t/p/w500/rqeYMLryjcawh2JeRpCVUDXYM5b.jpg",
    descrip: "Survivors struggle to stay alive in a zombie apocalypse.",
    rate: "5",
    duration: "11 seasons",
    type: "horror",
    trend:"tt",
    genre:"serie",
    imag:"https://4kwallpapers.com/images/wallpapers/the-walking-dead-3840x2160-11831.jpg",
    trailer: "https://www.youtube.com/embed/cu2ApTImBKc"
  },
 {
  name: "Ballerina",
  purl: "ballerina.jpg",
  descrip: "An animated tale of a young girl chasing her dream of becoming a ballerina.",
  rate: "4",
  duration: "1h 30min",
  type: "action",
  trend:"tt",
  genre:"film",
  imag:"https://4kwallpapers.com/images/walls/thumbs_3t/23623.jpg",
  trailer: "https://www.youtube.com/embed/b9Rr9ygb-ac"  // <-- embed format
},
{
  name: "Django",
  purl: "django.jpg",
  descrip: "A freed slave sets out to rescue his wife from a brutal plantation owner.",
  rate: "5",
  duration: "2h 45min",
  type: "action",
  trend:"tt",
  genre:"film",
  imag:"https://images7.alphacoders.com/674/674731.jpg",
  trailer: "https://www.youtube.com/embed/0fUCuvNlOCg"  // <-- embed format
}
,
  {
    name: "It",
    purl: "https://image.tmdb.org/t/p/w500/9E2y5Q7WlCVNEhP5GiVTjhEhx1o.jpg",
    descrip: "A group of kids face a terrifying clown that feeds on fear.",
    rate: "5",
    duration: "2h 15min",
    type: "horror",
    trend:"tt",
    genre:"film",
    imag:"https://wallpaperaccess.com/full/502839.png",
    trailer: "https://www.youtube.com/embed/xKJmEC5ieOk"
  },
  {
  name: "Home Alone",
  purl: "https://image.tmdb.org/t/p/w500/9wSbe4CwObACCQvaUVhWQyLR5Vz.jpg",
  descrip: "A young boy defends his home from burglars after being left alone at Christmas.",
  rate: "5",
  duration: "1h 43min",
  type: "comedie",
  trailer: "https://www.youtube.com/embed/jEDaVHmw7r4",
    trend:"tt",
    genre:"film",
    imag:"https://images4.alphacoders.com/112/1120715.jpg",
  
  },
  {
    name: "Prison Break",
    purl: "https://media-cache.cinematerial.com/p/500x/rkevtzje/prison-break-movie-cover.jpg?v=1456366206",
    descrip: "A man deliberately gets imprisoned to help his brother escape death row.",
    rate: "5",
    duration: "5 seasons",
    type: "action",
    trend:"tt",
    genre:"serie",
    imag:"https://cdn.wallpapersafari.com/65/83/XaeBPE.jpg",
    trailer: "https://www.youtube.com/embed/AL9zLctDJaU"
  },
  {
    name: "The Equalizer",
    purl: "equalizer.jpg",
    descrip: "A retired black-ops operative helps those in danger with his unique skills.",
    rate: "4",
    duration: "2h 12min",
    type: "action",
    trend:"tt",
    genre:"film",
    imag:"https://images8.alphacoders.com/140/1404742.jpg",
    trailer: "https://www.youtube.com/embed/VjctHUEmutw"
  },
  {
    name: "The Raid",
    purl: "theraid.jpg",
    descrip: "A SWAT team fights through a crime-infested apartment building in Indonesia.",
    rate: "5",
    duration: "1h 41min",
    type: "action",
    trend:"tt",
    genre:"film",
    imag:"https://wallpapercave.com/wp/wp9861712.jpg",
    trailer: "https://www.youtube.com/embed/m6Q7KnXpNOg"
  },
  {
    name: "Money Heist",
    purl: "https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg",
    descrip: "A criminal mastermind plans the biggest heist in history.",
    rate: "5",
    duration: "5 seasons",
    type: "action",
    trend:"tt",
    genre:"serie",
    imag:"https://wallpapercave.com/wp/wp6126886.jpg",
    trailer: "https://www.youtube.com/embed/_InqQJRqGW4"
  },




// .............comedie series

 {
    name: "Friends",
    purl: "https://image.tmdb.org/t/p/w500/2koX1xLkpTQM4IZebYvKysFW1Nh.jpg",
    descrip: "Follows the lives of six friends living in New York.",
    rate: "5",
    duration: "10 seasons",
    type: "comedie",
    trend:"tt",
    genre:"serie",
    imag:"https://wallpapercat.com/w/full/0/6/1/116776-1920x1080-desktop-1080p-friends-tv-series-wallpaper-photo.jpg",
    trailer: "https://www.youtube.com/embed/RasWhgd4vao"
  },
  {
    name: "Breaking Bad",
    purl: "https://m.media-amazon.com/images/I/812BhXzap+L.jpg",
    descrip: "A high school chemistry teacher turns to making meth after a cancer diagnosis.",
    rate: "5",
    duration: "5 seasons",
    type: "action",
    trend:"tt",
    genre:"serie",
    imag:"https://wallpapercat.com/w/full/e/4/6/22861-1920x1080-desktop-1080p-breaking-bad-wallpaper.jpg",
    trailer: "https://www.youtube.com/embed/HhesaQXLuRY"
  }


  
]);





const movieRef = useRef(null);


const scrollToMovies = () => {
  movieRef.current?.scrollIntoView({
    behavior: "smooth"
  });}

const [text, settext] = useState("");
const [rating, setrate] = useState("");


    const [activeTab, setActiveTab] = useState("movies");

  const [favorites, setFavorites] = useState([]);

  const addToFavorites = (movie) => {
    const exists = favorites.find(f => f.name === movie.name);

    if (!exists) {
      setFavorites([...favorites, movie]);
    }

  }


  const addToFavoriteser = (serie) => {
    const exists = favorites.find(f => f.name === serie.name);

    if (!exists) {
      setFavorites([...favorites, serie]);
    }

  }

  return (
    <div className="App">





            <Routes>
        <Route path="/" element={ <>      <Hero scrollToMovies={scrollToMovies} settext={settext}  />

          <div className="trending-title-container">
      <h2 className="trending-title">Hot Right Now!</h2>
      <p className="trending-subtitle">Catch the movies & series everyone is talking about 🎬</p>
    </div>
<Carosell  trend={trend} addToFavorites={addToFavorites}/>

      <div ref={movieRef}>
      {activeTab === 'movies' ? (
        <>
          <Filter setrate={setrate} settext={settext} activeTab={activeTab} setActiveTab={setActiveTab}/>
          <Movielist movies={movies} setMovies={setMovies} text={text} rating={rating} addToFavorites={addToFavorites} />
        </>
      ) : (
        <>
          <FilterSeries setrate={setrate} settext={settext} activeTab={activeTab} setActiveTab={setActiveTab}/>
          <Serieslist series={series} setSeries={setSeries} text={text} rating={rating} addToFavoriteser={addToFavoriteser}/>
        </>
      )}
  </div>
      
      <Herofoot /> </>} />
        <Route path="/movies" element={<> <Navv/> <Movies movies={movies} trend={trend}/><Herofoot /></> } />
        <Route path="/movies/:type" element={<><Navbarr/><Movies movies={movies} trend={trend}/><Herofoot/></>} />

        <Route path="/series" element={<> <Navv/> <Series series={series} trend={trend}/><Herofoot /></> } />
        <Route path="/series/:type" element={<><Navbarr/><Series series={series} trend={trend}/><Herofoot/></>} />
        <Route
          path="/account"
          element={<>   <Navbarr/>    <Account favorites={favorites} />   <Herofoot/></>}
        />
  
      </Routes>
    </div>
  );
}


export default App;
