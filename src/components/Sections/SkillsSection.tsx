import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const SkillsContainer = styled.section`
  background-color: #000;
  padding: 5rem 0;
`;

const Container = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
`;

const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 3rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const SkillCard = styled(motion.div)`
  background: rgba(20, 20, 20, 0.8);
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 0 20px rgba(255, 0, 0, 0.1);
  transition: all 0.3s ease;
  border: 1px solid rgba(255, 0, 0, 0.2);
  backdrop-filter: blur(5px);

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 10px 30px rgba(255, 0, 0, 0.3);
    border-color: rgba(255, 0, 0, 0.4);
  }

  h3 {
    color: #fff;
    margin-bottom: 1.5rem;
    display: flex;
    align-items: center;
    gap: 1rem;
    font-size: 1.5rem;

    span {
      font-size: 1.8rem;
    }
  }
`;

const SkillList = styled.ul`
  li {
    margin-bottom: 1rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: rgba(255, 255, 255, 0.9);
    position: relative;
    padding-left: 1.5rem;

    &::before {
      content: '';
      position: absolute;
      left: 0;
      width: 8px;
      height: 8px;
      background: #ff4d4d;
      border-radius: 50%;
    }
  }
`;

const SectionTitle = styled(motion.h2)`
  font-size: 2.5rem;
  text-align: center;
  background: linear-gradient(to bottom, #fff, #ff4d4d);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  position: relative;
  margin-bottom: 1rem;

  &::after {
    content: '';
    display: block;
    width: 80px;
    height: 4px;
    background: #ff0000;
    margin: 1rem auto 0;
  }
`;

const skillsData = [
  {
    title: 'Front-end',
    icon: '💻',
    skills: ['React', 'TypeScript', 'Next.js', 'Styled Components', 'Tailwind CSS','HTML5', 'CSS3',]
  },
  {
    title: 'UX E UI',
    icon: '🖥️',
    skills: ['Figma', 'Adobe XD', 'NestJS', 'Python', 'Django']
  },
  {
    title: 'Banco de Dados',
    icon: '🗄️',
    skills: ['MongoDB', 'PostgreSQL', 'MySQL']
  }
];

const SkillsSection: React.FC = () => {
  return (
    <SkillsContainer id="skills">
      <Container>
        <SectionTitle
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Minhas Habilidades
        </SectionTitle>
        
        <SkillsGrid>
          {skillsData.map((skillCategory, index) => (
            <SkillCard
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <h3>
                <span role="img" aria-label={skillCategory.title}>{skillCategory.icon}</span>
                {skillCategory.title}
              </h3>
              <SkillList>
                {skillCategory.skills.map((skill, skillIndex) => (
                  <motion.li
                    key={skillIndex}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + (index * 0.1 + skillIndex * 0.05), duration: 0.3 }}
                  >
                    {skill}
                  </motion.li>
                ))}
              </SkillList>
            </SkillCard>
          ))}
        </SkillsGrid>
      </Container>
    </SkillsContainer>
  );
};

export default SkillsSection;