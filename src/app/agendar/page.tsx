"use client"

import { ServiceCardItem } from "@/components/ui/service-card-item";
import { Button, Heading, HStack, RadioCardRoot, Separator, Steps, Text, useSteps, VStack } from "@chakra-ui/react";
import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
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

  const [value, setValue] = useState<string | null>("");

  return (
    <VStack as="main" gap={0}>
      <VStack as="section" w="100vw" width="100%" maxW={1440} align="start" pt={28} pb={16} px={6}>
        <Button onClick={handleGoToPrevStep} variant="ghost" rounded="lg" mb={6} >
          <LuArrowLeft />
          {steps.hasPrevStep ? "Voltar" : "Inicio"}
        </Button>

        <Heading as="h1" fontSize="4xl" >Agendar Serviços</Heading>

        {/* {!setSourceMapsEnabled.isCO} */}
        <Text>Passo {steps.value + 1} de {items.length}</Text>

        <Steps.RootProvider value={steps} gap={8}>
          <Steps.List gap={4}>
            {items.map((step, index) => (
              <Steps.Item flex={1} key={index} index={index} title={step.title}>
                <Separator w="100%" borderColor={steps.value == index ? "yellow.300" : "white"} borderWidth={2} />
              </Steps.Item>
            ))}
          </Steps.List>

          {items.map((step, index) => (
            <Steps.Content key={index} index={index}>
              {index == 0 && (
                < motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                  <Heading as="h2" size="2xl" fontWeight="semibold" color="yellow.300" mb={4}>Escolha o Serviço</Heading>

                  <RadioCardRoot gapY={4} value={value} onValueChange={(e) => setValue(e.value)}>
                    <ServiceCardItem value="polimento" duration="8h" name="Polimento Premium" price="R$1.200,00" />
                    <ServiceCardItem value="vitrificacao" duration="10h" name="Vitrificação" price="R$2.200,00" />
                    <ServiceCardItem value="lavagem-detalhada" duration="3h" name="Lavagem Detalhada" price="R$250,00" />
                    <ServiceCardItem value="higienizacao" duration="3h" name="Higienização Interna" price="R$800,00" />
                  </RadioCardRoot>
                </motion.div>
              )}

              {index == 1 && (
                < motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                  <Heading as="h2" size="2xl" fontWeight="semibold" color="yellow.300" mb={4}>Data e Horário</Heading>

                </motion.div>
              )}

              {index == 2 && (
                < motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                  <Heading as="h2" size="2xl" fontWeight="semibold" color="yellow.300" mb={4}>Seus Dados</Heading>

                </motion.div>
              )}
            </Steps.Content>
          ))}

          <Steps.CompletedContent>All steps are complete!</Steps.CompletedContent>

          <HStack w="100%" justify="end">
            <Steps.NextTrigger asChild>
              <Button size="lg" rounded="lg" colorPalette="yellow">Continuar</Button>
            </Steps.NextTrigger>
          </HStack>

        </Steps.RootProvider>
      </VStack>
    </VStack >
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