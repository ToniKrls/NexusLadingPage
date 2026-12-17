const WHATSAPP_NUMBER = '557999502436'

export const WHATSAPP_MESSAGES = {
  planIndividual:
    'Olá! Conheci o Nexus Comercial pelo site e tenho interesse em contratar o plano Funcionalidade Individual (R$ 49,90). Gostaria de saber mais sobre as funcionalidades disponíveis e como prosseguir com a contratação.',
  planGestaoOs:
    'Olá! Conheci o Nexus Comercial pelo site e tenho interesse em contratar o plano Gestão + OS (R$ 79,90). Gostaria de saber como prosseguir com a contratação.',
  planCompleto:
    'Olá! Conheci o Nexus Comercial pelo site e tenho interesse em contratar o plano Completo (R$ 99,90). Gostaria de saber como prosseguir com a contratação.',
  consultant:
    'Olá! Conheci o Nexus Comercial pelo site e gostaria de saber mais sobre o sistema e qual plano seria mais adequado para o meu negócio. Poderiam me ajudar?',
} as const

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
