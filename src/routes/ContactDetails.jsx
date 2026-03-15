import React from 'react'
import { useParams } from 'react-router-dom'

const ContactDetails = () => {
  const { id } = useParams()

  return (
    <div>
      <p>Exibindo mais informações do contato: {id}</p>
    </div>
  )
}

export default ContactDetails
