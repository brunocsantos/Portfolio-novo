import React from 'react';
import styled from 'styled-components';
import { 
  GitHub as GitHubIcon,
  LinkedIn as LinkedInIcon,
  Twitter as TwitterIcon 
} from '@mui/icons-material';

const FooterContainer = styled.footer`
  background-color: #2a2a2a;
  color: #ffffff;
  padding: 2rem 0;
  text-align: center;
`;

const SocialLinks = styled.div`
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
`;

const SocialLink = styled.a`
  color: #ffffff;
  transition: color 0.3s ease;
  
  &:hover {
    color: #6c63ff;
  }

  svg {
    font-size: 1.5rem;
  }
`;

const Copyright = styled.p`
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
`;

const Credits = styled.p`
  font-size: 0.8rem;
  color: #6c757d;

  a {
    color: #6c63ff;
    text-decoration: none;
    font-weight: 600;
  }
`;

const Footer: React.FC = () => {
  return (
    <FooterContainer>
      <SocialLinks>
        <SocialLink 
          href="https://github.com" 
          target="_blank" 
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <GitHubIcon />
        </SocialLink>
        
        <SocialLink 
          href="https://linkedin.com" 
          target="_blank" 
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <LinkedInIcon />
        </SocialLink>
        
        <SocialLink 
          href="https://twitter.com" 
          target="_blank" 
          rel="noopener noreferrer"
          aria-label="Twitter"
        >
          <TwitterIcon />
        </SocialLink>
      </SocialLinks>
      
      <Copyright>
        © {new Date().getFullYear()} Meu Portfólio. Todos os direitos reservados.
      </Copyright>
      
      <Credits>
        Desenvolvido com ❤️ por <a href="#home">Bruno Carvalho</a>
      </Credits>
    </FooterContainer>
  );
};

export default Footer;