"use client"

import { Button, ButtonGroup, Heading, Separator, Steps, Text, useSteps, VStack } from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { LuArrowLeft } from "react-icons/lu";

export default function Agendar() {

  const steps = useSteps({
    defaultStep: 0,
    count: items.length,
  })

  const router = useRouter();

  function handleGoToPrevStep() {
    if (steps.hasPrevStep) {
      steps.goToPrevStep()
    } else {
      router.push("/")
    }
  }

  return (
    <VStack as="main" gap={0}>
      <VStack as="section" w="100vw" w="100%" maxW={1440} align="start" pt={28} pb={16} px={6}>
        <Button onClick={handleGoToPrevStep} variant="ghost" rounded="lg" mb={6} >
          <LuArrowLeft />
          {steps.hasPrevStep ? "Voltar" : "Inicio"}
        </Button>

        <Heading as="h1" fontSize="4xl" >Agendar Serviços</Heading>

        {/* {!setSourceMapsEnabled.isCO} */}
        <Text>Passo {steps.value + 1} de {items.length}</Text>

        <Steps.RootProvider value={steps}>
          <Steps.List gap={4}>
            {items.map((step, index) => (
              <Steps.Item flex={1} key={index} index={index} title={step.title}>
                <Separator w="100%" borderColor={steps.value == index ? "yellow.500" : "red"} borderWidth={2} />
              </Steps.Item>
            ))}
          </Steps.List>
          {items.map((step, index) => (
            <Steps.Content key={index} index={index}>
              {step.description}
            </Steps.Content>
          ))}
          <Steps.CompletedContent>All steps are complete!</Steps.CompletedContent>

          <ButtonGroup size="sm" variant="outline">
            <Steps.PrevTrigger asChild>
              <Button>Prev</Button>
            </Steps.PrevTrigger>
            <Steps.NextTrigger asChild>
              <Button>Next</Button>
            </Steps.NextTrigger>
          </ButtonGroup>
        </Steps.RootProvider>
      </VStack>
    </VStack>
  )
}

const items = [
  {
    title: "Step 1",
    description: "Step 1 description",
  },
  {
    title: "Step 2",
    description: "Step 2 description",
  },
  {
    title: "Step 3",
    description: "Step 3 description",
  },
]