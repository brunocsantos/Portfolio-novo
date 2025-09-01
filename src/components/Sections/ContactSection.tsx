import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { 
  Send as SendIcon,
  Place as PlaceIcon,
  Phone as PhoneIcon,
  Email as EmailIcon
} from '@mui/icons-material';

const ContactContainer = styled.section`
  background-color: #F5F5F5;
  padding: 5rem 0;
`;

const Container = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
`;

const ContactContent = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 3rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ContactInfo = styled.div`
  h3 {
    font-size: 1.5rem;
    margin-bottom: 2rem;
    color: rgb(255, 0, 0);
  }
`;

const InfoItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 1.5rem;
  margin-bottom: 2rem;

  svg {
    font-size: 1.5rem;
    color: rgb(255, 0, 0);
    margin-top: 0.25rem;
  }

  div {
    h4 {
      font-size: 1.1rem;
      margin-bottom: 0.5rem;
    }

    p, a {
      color: #2A2A2A;
      line-height: 1.6;
    }

    a:hover {
      color: rgb(255, 0, 0);
      text-decoration: none;
    }
  }
`;

const ContactForm = styled.form`
  background: #FFFFFF;
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const FormLabel = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #2A2A2A;
`;

const FormInput = styled.input`
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 1rem;
  transition: all 0.3s ease;

  &:focus {
    border-color: rgb(255, 0, 0);
    outline: none;
    box-shadow: 0 0 0 2px rgba(108, 99, 255, 0.2);
  }
`;

const FormTextarea = styled.textarea`
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 1rem;
  min-height: 150px;
  resize: vertical;
  transition: all 0.3s ease;

  &:focus {
    border-color: rgb(255, 0, 0);
    outline: none;
    box-shadow: 0 0 0 2px rgba(108, 99, 255, 0.2);
  }
`;

const SubmitButton = styled.button`
  background: rgb(255, 0, 0);
  color: #FFFFFF;
  border: none;
  padding: 0.75rem 2rem;
  border-radius: 5px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;

  &:hover {
    background: rgb(255, 0, 0);
    transform: translateY(-2px);
  }
`;

const SectionTitle = styled(motion.h2)`
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 3rem;
  color: rgb(255, 0, 0);
  position: relative;

  &::after {
    content: '';
    display: block;
    width: 80px;
    height: 4px;
    background: rgb(255, 0, 0);
    margin: 1rem auto 0;
  }
`;

const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Formulário enviado:', formData);
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <ContactContainer id="contact">
      <Container>
        <SectionTitle
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Contato
        </SectionTitle>
        
        <ContactContent>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <ContactInfo>
              <h3>Informações de Contato</h3>
              
              <InfoItem>
                <PlaceIcon fontSize="medium" />
                <div>
                  <h4>Localização</h4>
                  <p>São Paulo, Brasil</p>
                </div>
              </InfoItem>
              
              <InfoItem>
                <EmailIcon fontSize="medium" />
                <div>
                  <h4>Email</h4>
                  <a href="mailto:Bruno5734@hotmail.com">Bruno5734@hotmail.com</a>
                </div>
              </InfoItem>
              
              <InfoItem>
                <PhoneIcon fontSize="medium" />
                <div>
                  <h4>Telefone</h4>
                  <a href="https://wa.me/11980482380"> (11) 98048-2380</a>
                </div>
              </InfoItem>
            </ContactInfo>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <ContactForm onSubmit={handleSubmit}>
              <FormGroup>
                <FormLabel htmlFor="name">Nome</FormLabel>
                <FormInput
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                />
              </FormGroup>
              
              <FormGroup>
                <FormLabel htmlFor="email">Email</FormLabel>
                <FormInput
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                />
              </FormGroup>
              
              <FormGroup>
                <FormLabel htmlFor="subject">Assunto</FormLabel>
                <FormInput
                  type="text"
                  id="subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  required
                />
              </FormGroup>
              
              <FormGroup>
                <FormLabel htmlFor="message">Mensagem</FormLabel>
                <FormTextarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  required
                />
              </FormGroup>
              
              <SubmitButton type="submit">
                Enviar Mensagem <SendIcon fontSize="small" />
              </SubmitButton>
            </ContactForm>
          </motion.div>
        </ContactContent>
      </Container>
    </ContactContainer>
  );
};

export default ContactSection;