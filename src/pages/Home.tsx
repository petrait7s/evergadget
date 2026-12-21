import Hero from '../components/Hero'
import Categories from '../components/Categories'
import Featured from '../components/Featured'
import Promo from '../components/Promo'
import Curtain from '../components/Curtain'

/** Tones morph deep → mid → royal → mid → (footer) deep. Each block slides over the previous one. */
export default function Home() {
  return <>
    <Curtain tone="deep" z={1} first><Hero /></Curtain>
    <Curtain tone="mid" z={2}><Categories /></Curtain>
    <Curtain tone="royal" z={3}><Featured /></Curtain>
    <Curtain tone="mid" z={4}><Promo /></Curtain>
  </>
}
