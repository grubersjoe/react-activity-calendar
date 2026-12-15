import type { ColorScheme } from '../types'

type Props = {
  name: string
  zeroColor: string
  colorScheme: ColorScheme
}

export function LoadingAnimation({ name, zeroColor, colorScheme }: Props) {
  const colorLoading = `oklab(from ${zeroColor} l a b)`
  const colorActive =
    colorScheme === 'light'
      ? `oklab(from ${zeroColor} calc(l * 0.96) a b)`
      : `oklab(from ${zeroColor} calc(l * 1.08) a b)`

  return (
    <style>
      {`
        @keyframes "${name}" {
          0% {
            fill: ${colorLoading};
          }
          50% {
            fill: ${colorActive};
          }
          100% {
            fill: ${colorLoading};
          }
        }
      `}
    </style>
  )
}
