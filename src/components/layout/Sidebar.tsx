import React, { useState } from 'react';
import styled from 'styled-components';
import Sidebar from 'react-sidebar';
import {
  Home as HomeIcon,
  Person as PersonIcon,
  Code as CodeIcon,
  Apps as ProjectsIcon,
  Email as ContactIcon,
  Menu as MenuIcon,
  Close as CloseIcon
} from '@mui/icons-material';

const SidebarContent = styled.div`
  height: 100vh;
  padding: 2rem;
  background-color: #2A2A2A;
  color: #FFFFFF;
  display: flex;
  flex-direction: column;
`;

const SidebarHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 3rem;
`;

const Logo = styled.h2`
  font-size: 1.5rem;
  color: rgb(255, 0, 0);
`;

const CloseButton = styled.button`
  color: #FFFFFF;
  font-size: 1.5rem;
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    color: rgb(255, 0, 0);
  }
`;

const NavList = styled.ul`
  flex-grow: 1;
`;

const NavItem = styled.li`
  margin-bottom: 1.5rem;
`;

const NavLink = styled.a`
  display: flex;
  align-items: center;
  padding: 0.75rem 1rem;
  border-radius: 4px;
  transition: all 0.3s ease;
  font-size: 1.1rem;
  color: inherit;

  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
    color: rgb(255, 0, 0);
    transform: translateX(5px);
  }

  svg {
    margin-right: 1rem;
    font-size: 1.2rem;
  }
`;

const SidebarFooter = styled.div`
  margin-top: auto;
  padding-top: 2rem;
  text-align: center;
  font-size: 0.9rem;
  color: #6C757D;
`;

const MenuButton = styled.button`
  position: fixed;
  top: 1.5rem;
  left: 1.5rem;
  z-index: 1000;
  background: rgb(255, 0, 0);
  color: #FFFFFF;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
  transition: all 0.3s ease;
  border: none;
  cursor: pointer;

  &:hover {
    background: rgb(160, 0, 0);
    transform: scale(1.1);
  }
`;

const CustomSidebar: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const sidebarContent = (
    <SidebarContent>
      <SidebarHeader>
        <Logo>Portfólio</Logo>
        <CloseButton onClick={() => setSidebarOpen(false)}>
          <CloseIcon fontSize="inherit" />
        </CloseButton>
      </SidebarHeader>
      
      <NavList>
        <NavItem>
          <NavLink href="#home" onClick={() => setSidebarOpen(false)}>
            <HomeIcon fontSize="inherit" /> Home
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink href="#about" onClick={() => setSidebarOpen(false)}>
            <PersonIcon fontSize="inherit" /> Sobre
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink href="#skills" onClick={() => setSidebarOpen(false)}>
            <CodeIcon fontSize="inherit" /> Habilidades
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink href="#projects" onClick={() => setSidebarOpen(false)}>
            <ProjectsIcon fontSize="inherit" /> Projetos
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink href="#contact" onClick={() => setSidebarOpen(false)}>
            <ContactIcon fontSize="inherit" /> Contato
          </NavLink>
        </NavItem>
      </NavList>
      
      <SidebarFooter>
        © {new Date().getFullYear()} Meu Portfólio
      </SidebarFooter>
    </SidebarContent>
  );

  return (
    <>
      <MenuButton onClick={() => setSidebarOpen(true)}>
        <MenuIcon fontSize="inherit" />
      </MenuButton>
      
      <Sidebar
        sidebar={sidebarContent}
        open={sidebarOpen}
        onSetOpen={setSidebarOpen}
        styles={{
          sidebar: {
            background: '#2A2A2A',
            width: '300px',
            position: 'fixed',
            zIndex: '9999',
          },
          root: {
            top: '0',
          },
          overlay: {
            backgroundColor: 'rgba(0, 0, 0, 0.7)',
            zIndex: '9998',
          },
        }}
        docked={false}
        transitions={true}
      >
        <div />
      </Sidebar>
    </>
  );
};

export default CustomSidebar;