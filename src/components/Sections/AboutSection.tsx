import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { 
  Code as ReactIcon,
  Storage as DatabaseIcon,
  PhoneAndroid as MobileIcon,
  Terminal as NodeIcon
} from '@mui/icons-material';

const AboutContainer = styled.section`
  background-color: #000;
  position: relative;
  padding: 5rem 0;
  
`;

const Container = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
`;

const AboutContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const AboutImage = styled.div`
  position: relative;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 0 30px rgba(255, 0, 0, 0.3);
  height: 400px;
  border: 1px solid rgba(255, 0, 0, 0.3);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  @media (max-width: 768px) {
    height: 300px;
  }
`;

const AboutText = styled.div`
  h3 {
    font-size: 2rem;
    margin-bottom: 1.5rem;
    color: #fff;
    background: linear-gradient(to right, #fff, #ff4d4d);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }

  p {
    margin-bottom: 1.5rem;
    line-height: 1.8;
    color: rgba(255, 255, 255, 0.9);
  }
`;

const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
`;

const SkillItem = styled(motion.div)`
  background: rgba(255, 0, 0, 0.1);
  padding: 1.5rem;
  border-radius: 8px;
  text-align: center;
  transition: all 0.3s ease;
  cursor: default;
  border: 1px solid rgba(255, 0, 0, 0.3);
  backdrop-filter: blur(5px);

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 4px 15px rgba(255, 0, 0, 0.3);
    background: rgba(255, 0, 0, 0.2);
  }

  svg {
    font-size: 2rem;
    margin-bottom: 1rem;
    color: #ff4d4d;
  }

  span {
    display: block;
    font-weight: 600;
    color: #fff;
  }
`;

const SectionTitle = styled(motion.h2)`
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 3rem;
  background: linear-gradient(to bottom, #fff, #ff4d4d);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  position: relative;

  &::after {
    content: '';
    display: block;
    width: 80px;
    height: 4px;
    background: #ff0000;
    margin: 1rem auto 0;
  }
`;

const AboutSection: React.FC = () => {
  const skills = [
    { icon: <ReactIcon fontSize="large" />, name: 'React' },
    { icon: <NodeIcon fontSize="large" />, name: 'HTML e CSS' },
    { icon: <DatabaseIcon fontSize="large" />, name: 'Banco de Dados' },
    { icon: <MobileIcon fontSize="large" />, name: 'Mobile' },
  ];

  return (
    <AboutContainer id="about">
      <Container>
        <SectionTitle
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Sobre Mim
        </SectionTitle>
        
        <AboutContent>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <AboutImage>
              <img src="https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Bruno Carvalho" />
            </AboutImage>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <AboutText>
              <h3>Desenvolvedor Front End</h3>
              <p>
                Com mais de 2 anos de experiência no desenvolvimento web, tenho trabalhado em diversos projetos 
                desde pequenos sites até aplicações empresariais complexas.
              </p>
              <p>
                Minha especialidade é criar soluções eficientes e escaláveis utilizando as melhores tecnologias 
                do mercado, sempre focando na experiência do usuário e na qualidade do código.
              </p>
              
              <SkillsGrid>
                {skills.map((skill, index) => (
                  <SkillItem
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.3 }}
                  >
                    {skill.icon}
                    <span>{skill.name}</span>
                  </SkillItem>
                ))}
              </SkillsGrid>
            </AboutText>
          </motion.div>
        </AboutContent>
      </Container>
    </AboutContainer>
  );
};

export default AboutSection;