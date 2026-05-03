import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

function BaseIcon(props: IconProps) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.8}
      viewBox="0 0 24 24"
      {...props}
    />
  )
}

export function InboxIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M4 7.5A2.5 2.5 0 0 1 6.5 5h11A2.5 2.5 0 0 1 20 7.5v9A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5z" />
      <path d="M4 9.5 11 14a1.8 1.8 0 0 0 2 0l7-4.5" />
    </BaseIcon>
  )
}

export function TodayIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect width="16" height="14" x="4" y="6" rx="3" />
      <path d="M8 4v4M16 4v4M8.5 11h7M8.5 15h4.5" />
    </BaseIcon>
  )
}

export function IdeasIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M9 18h6M9.5 21h5" />
      <path d="M8.5 15.5c-1.7-1.3-3-3.4-3-5.7A6.5 6.5 0 1 1 17 14.4c-.9.8-1.5 1.5-1.9 2.1H8.9c-.2-.3-.4-.7-.4-1Z" />
    </BaseIcon>
  )
}

export function CreateIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 5v14M5 12h14" />
      <rect width="18" height="18" x="3" y="3" rx="4" />
    </BaseIcon>
  )
}

export function SearchIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4 4" />
    </BaseIcon>
  )
}

export function SparkIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="m12 3 1.4 4.1L17.5 8.5l-4.1 1.4L12 14l-1.4-4.1L6.5 8.5l4.1-1.4Z" />
      <path d="m18 15 .8 2.2L21 18l-2.2.8L18 21l-.8-2.2L15 18l2.2-.8ZM5 14l.8 2.2L8 17l-2.2.8L5 20l-.8-2.2L2 17l2.2-.8Z" />
    </BaseIcon>
  )
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </BaseIcon>
  )
}

export function ArchiveIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M4.5 7h15M6.5 7l.6 10a2 2 0 0 0 2 1.9h5.8a2 2 0 0 0 2-1.9l.6-10" />
      <path d="M8 7V5.8A1.8 1.8 0 0 1 9.8 4h4.4A1.8 1.8 0 0 1 16 5.8V7M10 11.5h4" />
    </BaseIcon>
  )
}

export function NoteIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M6 5.5A2.5 2.5 0 0 1 8.5 3h7A2.5 2.5 0 0 1 18 5.5v13A2.5 2.5 0 0 1 15.5 21h-7A2.5 2.5 0 0 1 6 18.5z" />
      <path d="M9 8.5h6M9 12h6M9 15.5h4" />
    </BaseIcon>
  )
}

export function ReplyIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="m9 8-5 4 5 4" />
      <path d="M4 12h8.5a6.5 6.5 0 0 1 6.5 6.5" />
    </BaseIcon>
  )
}

export function CheckIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="m5 12 4.2 4.2L19 6.5" />
    </BaseIcon>
  )
}

export function CloseIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="m6 6 12 12M18 6 6 18" />
    </BaseIcon>
  )
}
