import { Cormorant_Garamond } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
})

export const metadata = {
  title: 'Habitua Imóvel | A vida é feita de mudanças',
  description: 'Encontre o imóvel ideal para sua família com a Habitua Imóvel. Mais de 15 anos ajudando famílias a realizar o sonho da casa própria.',
  keywords: 'imóveis, casas à venda, apartamentos, imobiliária, São Paulo',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={cormorant.variable}>
      <body className={cormorant.className}>
        {children}
      </body>
    </html>
  )
}