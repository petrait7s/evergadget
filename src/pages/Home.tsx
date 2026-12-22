import Hero from '../components/Hero'
import Categories from '../components/Categories'
import ShopByNeed from '../components/ShopByNeed'
import Featured from '../components/Featured'
import HomeMore from '../components/HomeMore'

export default function Home() {
  return <>
    <div data-tone="deep"><Hero /></div>
    <div data-tone="mid"><Categories /><ShopByNeed /></div>
    <div data-tone="royal"><Featured /></div>
    <div data-tone="mid"><HomeMore /></div>
  </>
}
