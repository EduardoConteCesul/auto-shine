import { RadioCardItem, RadioCardItemControl, RadioCardItemDescription, RadioCardItemHiddenInput, RadioCardItemIndicator, RadioCardItemProps, RadioCardItemText, Text, VStack } from "@chakra-ui/react";

interface ServiceCardItemProps extends RadioCardItemProps{
  name: string,
  duration: string
  price: string
}

export function ServiceCardItem({id, name, duration, price, ...rest}: ServiceCardItemProps) {
  return (
    <RadioCardItem
      {...rest}
      p={5}
      rounded="xl"
      _checked={{ borderColor: "yellow.500", shadowColor: "yellow.500" }}
      _hover={{ borderColor: "yellow.500", shadowColor: "yellow.500", bg: "gray.950" }}
      transition="all 0.5s"
    >
      <RadioCardItemHiddenInput />
      <RadioCardItemControl justifyContent="space-between">
        <VStack alignItems="start">
          <RadioCardItemText as="h3" fontSize="lg" fontWeight="semibold" color="yellow.300">{name}</RadioCardItemText>
          <RadioCardItemDescription color="fg.muted" fontSize="sm">{duration}</RadioCardItemDescription>
        </VStack>
        <Text color="yellow.300" fontWeight="bold">{price}</Text>
      </RadioCardItemControl>
    </RadioCardItem>
  )
}