
import React from 'react'
import {useNavigate} from 'react-router-dom'
import SchemeForm from '../components/SchemeForm.jsx'
import {generateSchedule} from '../hooks/useSchemeGenerator.js'
import {saveScheme} from '../services/storage.js'

export default function SchemeCreate() {
  const navigate = useNavigate()

  const handleSubmit = async ({scheme, settings}) => {
    const schedule = generateSchedule(scheme, settings)
    const schemeWithSchedule = {...scheme, schedule, settings}
    await saveScheme(schemeWithSchedule)
    navigate(`/view/${scheme.id}`)
  }

  return <SchemeForm onSubmit={handleSubmit} />
}
