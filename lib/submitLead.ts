const WEB3FORMS_KEY = '007d5799-9171-4c15-b1b6-0f55f18a9040';

export interface LeadPayload {
  name: string;
  email: string;
  company: string;
  phone?: string;
  /** Short label of where the lead came from, e.g. "Brochure: GST Company Profile" */
  source: string;
}

/** Sends a lead to the website inbox via Web3Forms. Resolves true on success. */
export async function submitLead(lead: LeadPayload): Promise<boolean> {
  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        name: lead.name,
        email: lead.email,
        company: lead.company,
        phone: lead.phone || '',
        subject: `${lead.source} - ${lead.name} (${lead.company})`,
        message: `Source: ${lead.source}\n-----------------\nName: ${lead.name}\nCompany: ${lead.company}\nCompany Email: ${lead.email}\nPhone: ${lead.phone || 'Not provided'}`,
        from_name: 'GST Website Lead',
        reply_to: lead.email,
      }),
    });
    const data = await response.json();
    return Boolean(data.success);
  } catch {
    return false;
  }
}

export function triggerDownload(url: string, filename: string) {
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}
