import { useNavigate } from 'react-router-dom'
import Hero from '../components/Hero'
import HowItWorks from '../components/HowItWorks'
import ExampleShowcase from '../components/ExampleShowcase'
import FAQ from '../components/FAQ'

const Home = () => {
  const navigate = useNavigate()

  return (
    <>
      <Hero />
      <HowItWorks />
      <ExampleShowcase />
      <FAQ />
    </>
  )
}

export default Home
