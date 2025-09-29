import { Avatar } from "@chakra-ui/react"

const AvatarComponent = ({src}: {src: string}) => {
  return (
    <Avatar.Root>
      <Avatar.Image src={src} alt="Avatar"/>
    </Avatar.Root>
  )
}

export default AvatarComponent