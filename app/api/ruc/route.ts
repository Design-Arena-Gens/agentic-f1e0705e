import { NextRequest, NextResponse } from 'next/server'

interface ApiRucResponse {
  success: boolean
  data?: {
    ruc: string
    nombre_o_razon_social: string
    estado_del_contribuyente: string
    condicion_de_domicilio: string
    ubigeo: string[]
    tipo_de_via: string
    nombre_de_via: string
    codigo_de_zona: string
    tipo_de_zona: string
    numero: string
    interior: string
    lote: string
    departamento: string
    manzana: string
    kilometro: string
    direccion: string
    distrito: string
    provincia: string
    departamento_desc: string
    tipo_contribuyente: string
    fecha_inscripcion: string
  }
  error?: string
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const ruc = searchParams.get('numero')

  if (!ruc) {
    return NextResponse.json(
      { error: 'Número de RUC es requerido' },
      { status: 400 }
    )
  }

  if (!/^\d{11}$/.test(ruc)) {
    return NextResponse.json(
      { error: 'RUC debe tener 11 dígitos' },
      { status: 400 }
    )
  }

  try {
    // Using api.apis.net.pe which is a free public API for RUC lookup
    const response = await fetch(`https://api.apis.net.pe/v2/sunat/ruc?numero=${ruc}`, {
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'Mozilla/5.0'
      }
    })

    if (!response.ok) {
      // Try alternative API
      const altResponse = await fetch(`https://dniruc.apisperu.com/api/v1/ruc/${ruc}`, {
        headers: {
          'Accept': 'application/json',
          'User-Agent': 'Mozilla/5.0'
        }
      })

      if (!altResponse.ok) {
        return NextResponse.json(
          { error: 'RUC no encontrado o servicio no disponible' },
          { status: 404 }
        )
      }

      const altData = await altResponse.json()

      // Transform alternative API response
      return NextResponse.json({
        ruc: altData.ruc || ruc,
        razonSocial: altData.razonSocial || altData.nombre || 'No disponible',
        estado: altData.estado || 'No disponible',
        condicion: altData.condicion || 'No disponible',
        direccion: altData.direccion || 'No disponible',
        ubigeo: `${altData.departamento || ''} - ${altData.provincia || ''} - ${altData.distrito || ''}`.trim(),
        tipoContribuyente: altData.tipo || 'No disponible',
        fechaInscripcion: altData.fechaInscripcion || 'No disponible'
      })
    }

    const data: ApiRucResponse = await response.json()

    if (!data.success || !data.data) {
      return NextResponse.json(
        { error: 'RUC no encontrado' },
        { status: 404 }
      )
    }

    const rucData = data.data

    return NextResponse.json({
      ruc: rucData.ruc,
      razonSocial: rucData.nombre_o_razon_social || 'No disponible',
      estado: rucData.estado_del_contribuyente || 'No disponible',
      condicion: rucData.condicion_de_domicilio || 'No disponible',
      direccion: rucData.direccion || 'No disponible',
      ubigeo: rucData.ubigeo ? rucData.ubigeo.join(' - ') : 'No disponible',
      tipoContribuyente: rucData.tipo_contribuyente || 'No disponible',
      fechaInscripcion: rucData.fecha_inscripcion || 'No disponible'
    })

  } catch (error) {
    console.error('Error fetching RUC:', error)
    return NextResponse.json(
      { error: 'Error al consultar el servicio. Por favor, intente nuevamente.' },
      { status: 500 }
    )
  }
}
