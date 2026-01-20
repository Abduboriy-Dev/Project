import DetailLogo from "@/assets/icons/detailLogo.svg?react"
import close from "@/assets/icons/close.svg?react"
import open from "@/assets/icons/open.svg?react"
import download from "@/assets/icons/download.svg?react"

const icons = {
  detailLogo: DetailLogo,
  close: close,
  open: open,
  download: download,
} as const

type IconName = keyof typeof icons

interface IconProps extends React.SVGProps<SVGSVGElement> {
  name: IconName
}

export function Icon({ name, ...props }: IconProps) {
  const Component = icons[name]
  return <Component {...props} />
}
