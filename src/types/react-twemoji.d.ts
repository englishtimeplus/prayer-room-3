declare module 'react-twemoji' {
  import { ReactNode, Component } from 'react'
  
  interface TwemojiOptions {
    className?: string
    folder?: string
    ext?: string
    size?: string | number
    noWrapper?: boolean
  }
  
  interface TwemojiProps {
    children: ReactNode
    options?: TwemojiOptions
    noWrapper?: boolean
  }
  
  export default class Twemoji extends Component<TwemojiProps> {}
}
