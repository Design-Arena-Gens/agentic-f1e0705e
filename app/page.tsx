'use client'

import { useState } from 'react'

interface RUCData {
  ruc: string
  razonSocial: string
  estado: string
  condicion: string
  direccion: string
  ubigeo: string
  tipoContribuyente: string
  fechaInscripcion: string
}

export default function Home() {
  const [ruc, setRuc] = useState('')
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState<RUCData | null>(null)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!ruc || ruc.length !== 11) {
      setError('El RUC debe tener 11 dígitos')
      return
    }

    setLoading(true)
    setError('')
    setData(null)

    try {
      const response = await fetch(`/api/ruc?numero=${ruc}`)
      const result = await response.json()

      if (response.ok) {
        setData(result)
      } else {
        setError(result.error || 'Error al consultar el RUC')
      }
    } catch (err) {
      setError('Error de conexión. Por favor, intente nuevamente.')
    } finally {
      setLoading(false)
    }
  }

  const handleRucChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 11)
    setRuc(value)
    setError('')
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '16px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        padding: '40px',
        maxWidth: '600px',
        width: '100%'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h1 style={{
            color: '#1a202c',
            fontSize: '32px',
            fontWeight: 'bold',
            margin: '0 0 10px 0'
          }}>
            Consulta RUC
          </h1>
          <p style={{
            color: '#718096',
            fontSize: '16px',
            margin: 0
          }}>
            Obtén información de empresas en Perú
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ marginBottom: '30px' }}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{
              display: 'block',
              color: '#4a5568',
              fontSize: '14px',
              fontWeight: '600',
              marginBottom: '8px'
            }}>
              Número de RUC
            </label>
            <input
              type="text"
              value={ruc}
              onChange={handleRucChange}
              placeholder="Ingrese 11 dígitos"
              style={{
                width: '100%',
                padding: '12px 16px',
                fontSize: '16px',
                border: '2px solid #e2e8f0',
                borderRadius: '8px',
                outline: 'none',
                transition: 'border-color 0.2s',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => e.target.style.borderColor = '#667eea'}
              onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '14px',
              backgroundColor: loading ? '#a0aec0' : '#667eea',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'background-color 0.2s',
              boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)'
            }}
            onMouseEnter={(e) => {
              if (!loading) e.currentTarget.style.backgroundColor = '#5a67d8'
            }}
            onMouseLeave={(e) => {
              if (!loading) e.currentTarget.style.backgroundColor = '#667eea'
            }}
          >
            {loading ? 'Consultando...' : 'Consultar'}
          </button>
        </form>

        {error && (
          <div style={{
            backgroundColor: '#fed7d7',
            color: '#c53030',
            padding: '12px 16px',
            borderRadius: '8px',
            marginBottom: '20px',
            fontSize: '14px'
          }}>
            {error}
          </div>
        )}

        {data && (
          <div style={{
            backgroundColor: '#f7fafc',
            borderRadius: '8px',
            padding: '24px',
            border: '1px solid #e2e8f0'
          }}>
            <h2 style={{
              color: '#2d3748',
              fontSize: '20px',
              fontWeight: 'bold',
              marginTop: 0,
              marginBottom: '20px'
            }}>
              Información del Contribuyente
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <InfoRow label="RUC" value={data.ruc} />
              <InfoRow label="Razón Social" value={data.razonSocial} highlight />
              <InfoRow label="Estado" value={data.estado} />
              <InfoRow label="Condición" value={data.condicion} />
              <InfoRow label="Tipo de Contribuyente" value={data.tipoContribuyente} />
              <InfoRow label="Dirección" value={data.direccion} />
              <InfoRow label="Ubigeo" value={data.ubigeo} />
              <InfoRow label="Fecha de Inscripción" value={data.fechaInscripcion} />
            </div>
          </div>
        )}

        <div style={{
          marginTop: '30px',
          paddingTop: '20px',
          borderTop: '1px solid #e2e8f0',
          textAlign: 'center'
        }}>
          <p style={{
            color: '#718096',
            fontSize: '12px',
            margin: 0
          }}>
            Información obtenida de fuentes públicas de SUNAT
          </p>
        </div>
      </div>
    </div>
  )
}

function InfoRow({ label, value, highlight = false }: { label: string, value: string, highlight?: boolean }) {
  return (
    <div>
      <div style={{
        color: '#718096',
        fontSize: '12px',
        fontWeight: '600',
        marginBottom: '4px',
        textTransform: 'uppercase',
        letterSpacing: '0.5px'
      }}>
        {label}
      </div>
      <div style={{
        color: highlight ? '#667eea' : '#2d3748',
        fontSize: '15px',
        fontWeight: highlight ? '600' : '400'
      }}>
        {value}
      </div>
    </div>
  )
}
