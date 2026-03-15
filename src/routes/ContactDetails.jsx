import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const ContactDetails = () => {
  const { id } = useParams()

  // 6- Redirect
  const navigate = useNavigate()

  const handleContact = () => {
    console.log('Contato enviado')
    return navigate('/')
  }

  return (
    <div>
      <p>Exibindo mais informações do contato: {id}</p>
      <button onClick={handleContact}>Enviar mensagem</button>
    </div>
  )
}

export default ContactDetails
