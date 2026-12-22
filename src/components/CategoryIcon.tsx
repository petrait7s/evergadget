import {
  Smartphone, Laptop, Tablet, Watch, Headphones, Speaker, Gamepad2, Keyboard,
  Camera, House, BatteryCharging, Cable, Box, type LucideProps,
} from 'lucide-react'

const icons = {
  smartphone: Smartphone, laptop: Laptop, tablet: Tablet, watch: Watch, headphones: Headphones,
  'mobile-audio': Smartphone, 'computer-gaming': Laptop, 'smart-security': Watch, 'home-care-electrical': House,
  speaker: Speaker, gamepad: Gamepad2, keyboard: Keyboard, camera: Camera, home: House,
  house: House, battery: BatteryCharging, 'battery-charging': BatteryCharging, cable: Cable,
  'plug-zap': BatteryCharging, shield: Box, 'shield-check': Box, earbuds: Headphones,
  mic: Speaker, briefcase: Laptop, fan: Box, usb: Cable, database: Box, mouse: Keyboard,
  lightbulb: House, cctv: Camera, 'door-closed': House, 'map-pin': Camera, wind: Box,
  scissors: Box, package: Box, activity: Watch, coffee: Box, blend: Box, utensils: Box,
  plug: Cable, flashlight: BatteryCharging,
}

export default function CategoryIcon({ name, ...props }: { name: string } & LucideProps) {
  const Icon = icons[name as keyof typeof icons] ?? Box
  return <Icon strokeWidth={1.5} {...props} />
}
