import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { api_key, list_id, subscribers } = await req.json();

    if (!api_key || !list_id || !subscribers?.length) {
      return new Response(JSON.stringify({ error: "Missing api_key, list_id, or subscribers" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Extract Mailchimp data center from API key (e.g. "xxx-us21" → "us21")
    const dc = api_key.split("-").pop();
    if (!dc) {
      return new Response(JSON.stringify({ error: "Invalid API key format. Expected format: key-dc" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const baseUrl = `https://${dc}.api.mailchimp.com/3.0`;
    const authHeader = "Basic " + btoa(`anystring:${api_key}`);

    // Use batch subscribe/update endpoint
    const members = subscribers.map((s: { email: string; first_name: string; last_name: string }) => ({
      email_address: s.email,
      status_if_new: "subscribed",
      merge_fields: {
        FNAME: s.first_name,
        LNAME: s.last_name,
      },
    }));

    const response = await fetch(`${baseUrl}/lists/${list_id}`, {
      method: "POST",
      headers: {
        Authorization: authHeader,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        members,
        update_existing: true,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Mailchimp API error:", response.status, errorText);
      return new Response(JSON.stringify({ error: `Mailchimp error: ${response.status}`, details: errorText }), {
        status: response.status,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const result = await response.json();

    return new Response(JSON.stringify({
      message: `Synced! ${result.total_created || 0} added, ${result.total_updated || 0} updated, ${result.error_count || 0} errors.`,
      total_created: result.total_created,
      total_updated: result.total_updated,
      error_count: result.error_count,
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("mailchimp-sync error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
