import { NextResponse } from 'next/server';
import { captureLead, leadDetails } from '@/lib/crm/leads';

export const runtime = 'nodejs';

// Recibe el lead de la landing de Ruta Local y lo reenvía al webhook de
// GoHighLevel (pipeline "Ruta Local Leads"). Configura la URL del webhook en
// la variable de entorno GHL_RUTA_LOCAL_WEBHOOK_URL. Si no está definida,
// la respuesta sigue siendo 200: el formulario usa WhatsApp como respaldo.
export async function POST(request: Request) {
  let lead: Record<string, unknown>;
  try {
    lead = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid_json' }, { status: 400 });
  }

  if (!lead || typeof lead.nombre !== 'string' || !lead.nombre.trim()) {
    return NextResponse.json({ ok: false, error: 'missing_name' }, { status: 400 });
  }
  const nombre = String(lead.nombre ?? '').trim();
  if (nombre) {
    try {
      await captureLead({
        name: nombre,
        email: String(lead.email ?? ''),
        phone: String(lead.telefono ?? ''),
        city: String(lead.municipio ?? ''),
        form: 'ruta-local',
        details: leadDetails(lead),
      }, request);
    } catch (error) {
      console.error('[ruta-local] crm:', error instanceof Error ? error.name : 'error');
      if (process.env.CRM_INGEST_URL || process.env.CRM_INGEST_TOKEN) {
        return NextResponse.json({ ok: false, error: 'crm_unavailable' }, { status: 503 });
      }
    }
  }

  const webhook = process.env.GHL_RUTA_LOCAL_WEBHOOK_URL;
  if (!webhook) {
    // Sin webhook configurado: registramos y dejamos que el respaldo opere.
    // Los datos personales no se incluyen en los logs.
    return NextResponse.json({ ok: true, forwarded: false });
  }

  try {
    const res = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ source: 'ruta-local-landing', ...lead }),
    });
    return NextResponse.json({ ok: res.ok, forwarded: true });
  } catch (error) {
    console.error('[ruta-local] error reenviando a GHL:', error);
    return NextResponse.json({ ok: false, forwarded: false }, { status: 502 });
  }
}
