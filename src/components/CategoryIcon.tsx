import {
  Smartphone, Laptop, Tablet, Watch, Headphones, Speaker, Gamepad2, Keyboard,
  Camera, House, BatteryCharging, Cable, Box, type LucideProps,
} from 'lucide-react'

const icons = {
  smartphone: Smartphone, laptop: Laptop, tablet: Tablet, watch: Watch, headphones: Headphones,
  speaker: Speaker, gamepad: Gamepad2, keyboard: Keyboard, camera: Camera, home: House,
  battery: BatteryCharging, cable: Cable,
}

export default function CategoryIcon({ name, ...props }: { name: string } & LucideProps) {
  const Icon = icons[name as keyof typeof icons] ?? Box
  return <Icon strokeWidth={1.4} {...props} />
}
