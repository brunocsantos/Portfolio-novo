import React from 'react';
import styled, { keyframes } from 'styled-components';
import { motion } from 'framer-motion';
import { 
  GitHub as GitHubIcon,
  LinkedIn as LinkedInIcon,
  GetApp as DownloadIcon
} from '@mui/icons-material';

// Animação de partículas
const particleAnimation = keyframes`
  0% {
    transform: translateY(0) translateX(0) rotate(0deg);
    opacity: 1;
  }
  100% {
    transform: translateY(-1000px) translateX(500px) rotate(720deg);
    opacity: 0;
  }
`;

// Animação de ondas vermelhas
const waveAnimation = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;

// Animação de gradiente pulsante
const gradientPulse = keyframes`
  0%, 100% {
    background-position: 0% 50%;
    background-size: 200% 200%;
  }
  50% {
    background-position: 100% 50%;
    background-size: 250% 250%;
  }
`;

// Animação de pulsação para a imagem
const pulseAnimation = keyframes`
  0% {
    transform: scale(0.98);
    box-shadow: 0 0 0 0 rgba(255, 0, 0, 0.7);
  }
  70% {
    transform: scale(1);
    box-shadow: 0 0 0 15px rgba(255, 0, 0, 0);
  }
  100% {
    transform: scale(0.98);
    box-shadow: 0 0 0 0 rgba(255, 0, 0, 0);
  }
`;

// Novas animações para o efeito de digitação
const typingAnimation = keyframes`
  from { width: 0 }
  to { width: 100% }
`;

const blinkCaret = keyframes`
  from, to { border-color: transparent }
  50% { border-color: #ff4d4d }
`;

const HeroContainer = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;
  background-color: #000;
`;

const GradientBackground = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(-45deg, #000, #1a0000, #330000, #000);
  background-size: 200% 200%;
  animation: ${gradientPulse} 12s ease infinite;
  z-index: -3;
`;

const Particles = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -2;
  overflow: hidden;

  &::before, &::after {
    content: '';
    position: absolute;
    width: 100%;
    height: 100%;
    background-image: radial-gradient(circle, rgba(255, 0, 0, 0.2) 1px, transparent 1px);
    background-size: 30px 30px;
    animation: ${particleAnimation} 15s linear infinite;
  }

  &::after {
    background-image: radial-gradient(circle, rgba(255, 255, 255, 0.1) 1px, transparent 1px);
    animation-delay: -5s;
    animation-duration: 20s;
  }
`;

const Waves = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  width: 200%;
  height: 100%;
  background: radial-gradient(circle at 50% 120%, rgba(255, 0, 0, 0.1), transparent 70%);
  z-index: -1;
  animation: ${waveAnimation} 30s linear infinite;
  transform-origin: 50% 100%;
`;

const GridPattern = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: 
    linear-gradient(to right, rgba(255,0,0,0.1) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255,0,0,0.1) 1px, transparent 1px);
  background-size: 30px 30px;
  mask-image: radial-gradient(ellipse 60% 50% at 50% 0%, #000 70%, transparent 100%);
  z-index: 0;
`;

const HeroContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
  padding: 5rem 1.5rem;
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 2rem;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const HeroText = styled.div`
  max-width: 600px;
`;

const HeroImageContainer = styled(motion.div)`
  width: 400px;
  height: 400px;
  border-radius: 20px;
  overflow: hidden;
  position: relative;
  animation: ${pulseAnimation} 3s infinite;
  box-shadow: 0 0 30px rgba(255, 0, 0, 0.5);

  @media (max-width: 768px) {
    width: 300px;
    height: 300px;
    margin-top: 2rem;
  }
`;

const HeroImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const HeroSubtitle = styled(motion.p)`
  font-size: 1.25rem;
  margin-bottom: 1rem;
  color: rgba(255, 255, 255, 0.8);
`;

const HeroTitle = styled(motion.h1)`
  font-size: 3.5rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  line-height: 1.2;
  background: linear-gradient(to bottom, #fff, #ff4d4d);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  position: relative;
  display: inline-block;
  overflow: hidden;
  white-space: nowrap;
  letter-spacing: 2px;
  border-right: 3px solid #ff4d4d;
  animation: 
    ${typingAnimation} 3.5s steps(30, end),
    ${blinkCaret} 0.75s step-end infinite;

  @media (max-width: 768px) {
    font-size: 2.5rem;
    animation: 
      ${typingAnimation} 2.5s steps(30, end),
      ${blinkCaret} 0.75s step-end infinite;
  }
`;

const HeroDescription = styled(motion.p)`
  font-size: 1.25rem;
  margin-bottom: 2rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.9);
`;

const ButtonGroup = styled(motion.div)`
  display: flex;
  gap: 1rem;
  margin-bottom: 3rem;
  flex-wrap: wrap;
`;

const PrimaryButton = styled(motion.a)`
  background: #ff0000;
  color: #fff;
  padding: 0.75rem 2rem;
  border-radius: 50px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(255, 0, 0, 0.3);
  transition: all 0.3s ease;

  &:hover {
    background: #cc0000;
    box-shadow: 0 6px 20px rgba(255, 0, 0, 0.4);
  }
`;

const SecondaryButton = styled(motion.a)`
  border: 2px solid #ff0000;
  color: #fff;
  padding: 0.75rem 2rem;
  border-radius: 50px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  cursor: pointer;
  backdrop-filter: blur(5px);
  background: rgba(255, 0, 0, 0.1);
  transition: all 0.3s ease;

  &:hover {
    background: rgba(255, 0, 0, 0.2);
    border-color: #ff4d4d;
  }
`;

const SocialLinks = styled(motion.div)`
  display: flex;
  gap: 1.5rem;
  margin-top: 3rem;
`;

const SocialLink = styled(motion.a)`
  color: #fff;
  font-size: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: rgba(255, 0, 0, 0.2);
  transition: all 0.3s ease;

  &:hover {
    background: rgba(255, 0, 0, 0.4);
    transform: translateY(-3px);
  }
`;

const HeroSection: React.FC = () => {
  const handleAnimationEnd = () => {
    // Remove a animação após completar para manter o gradiente
    const elements = document.querySelectorAll('.hero-title');
    elements.forEach(el => {
      
    });
  };

  return (
    <HeroContainer id="home">
      <GradientBackground />
      <Particles />
      <Waves />
      <GridPattern />
      
      <HeroContent>
        <HeroText>
          <HeroSubtitle
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            Olá, eu sou
          </HeroSubtitle>
          
          <HeroTitle
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            onAnimationEnd={handleAnimationEnd}
            className="hero-title"
          >
            BRUNO CARVALHO
          </HeroTitle>
          
          <HeroDescription
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            Desenvolvedor Front-End especializado em criar soluções web modernas e performáticas.
          </HeroDescription>
          
          <ButtonGroup
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            <PrimaryButton
              href="#contact"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
            >
              Contate-me
            </PrimaryButton>
            
            <SecondaryButton
              href="/cv.pdf"
              download
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
            >
              <DownloadIcon fontSize="small" /> Baixar CV
            </SecondaryButton>
          </ButtonGroup>
          
          <SocialLinks
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
          >
            <SocialLink
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <GitHubIcon fontSize="large" />
            </SocialLink>
            
            <SocialLink
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <LinkedInIcon fontSize="large" />
            </SocialLink>
          </SocialLinks>
        </HeroText>

        <HeroImageContainer
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <HeroImage 
            src="https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
            alt="Bruno Carvalho"
          />
        </HeroImageContainer>
      </HeroContent>
    </HeroContainer>
  );
};

export default HeroSection;