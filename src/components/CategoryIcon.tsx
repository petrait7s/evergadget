import {
  Smartphone, Laptop, Tablet, Watch, Headphones, Speaker, Gamepad2, Keyboard,
  Camera, House, Battery, BatteryCharging, Cable, Flame, Box, Activity, Blend,
  Briefcase, Coffee, Cctv, Database, DoorClosed, Fan, Flashlight, Lightbulb,
  MapPin, Mic, Mouse, Package, Plug, Scissors, Shield, ShieldCheck, Usb,
  Utensils, Wind, Zap, type LucideIcon, type LucideProps,
} from 'lucide-react'

// Every icon token in taxonomy.ts resolves to a deliberate Lucide glyph.
const icons = {
  smartphone: Smartphone, laptop: Laptop, tablet: Tablet, watch: Watch, headphones: Headphones,
  'mobile-audio': Smartphone, 'computer-gaming': Laptop, 'smart-security': Watch, 'home-care-electrical': House,
  speaker: Speaker, gamepad: Gamepad2, keyboard: Keyboard, camera: Camera, home: House, house: House,
  battery: Battery, 'battery-charging': BatteryCharging, cable: Cable, 'plug-zap': Zap,
  shield: Shield, 'shield-check': ShieldCheck, earbuds: Headphones, mic: Mic, briefcase: Briefcase,
  fan: Fan, usb: Usb, database: Database, mouse: Mouse, lightbulb: Lightbulb, cctv: Cctv,
  'door-closed': DoorClosed, 'map-pin': MapPin, wind: Wind, scissors: Scissors, package: Package,
  activity: Activity, coffee: Coffee, blend: Blend, utensils: Utensils, plug: Plug,
  flashlight: Flashlight, flame: Flame,
} satisfies Record<string, LucideIcon>

export default function CategoryIcon({ name, ...props }: { name: string } & LucideProps) {
  const Icon = icons[name as keyof typeof icons] ?? Box
  return <Icon strokeWidth={1.5} {...props} />
}
