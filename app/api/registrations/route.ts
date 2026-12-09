import { GoogleAuth } from "google-auth-library";
import { registrationRow } from "../../../content/validate-registration";
export const runtime = "nodejs";
const MAX_BYTES = 8192;
export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const allowedOrigin = process.env.REGISTRATION_ORIGIN || new URL(request.url).origin;
  if (origin && origin !== allowedOrigin) return Response.json({error:"Invalid origin"},{status:403});
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) return Response.json({error:"Expected JSON"},{status:415});
  let input: unknown;
  try {
    if (Number(request.headers.get("content-length")) > MAX_BYTES) return Response.json({error:"Request too large"},{status:413});
    if (!request.body) return Response.json({error:"Invalid request"},{status:400});
    const reader=request.body.getReader(); const decoder=new TextDecoder(); let text="", bytes=0;
    while(true){const {done,value}=await reader.read();if(done)break;bytes+=value.byteLength;if(bytes>MAX_BYTES){await reader.cancel();return Response.json({error:"Request too large"},{status:413});}text+=decoder.decode(value,{stream:true});}
    text+=decoder.decode(); input=JSON.parse(text);
  } catch { return Response.json({error:"Invalid request"},{status:400}); }
  const row=registrationRow(input);
  if (!row) return Response.json({error:"Invalid registration"},{status:400});
  const sheetId=process.env.GOOGLE_SHEET_ID;
  if (!sheetId || sheetId === "your-spreadsheet-id") return Response.json({error:"Registration unavailable"},{status:503});
  const tab=(process.env.GOOGLE_SHEET_TAB || "Registrations").replace(/'/g,"''");
  const range=encodeURIComponent("'"+tab+"'!A:K");
  try {
    const auth=new GoogleAuth({scopes:["https://www.googleapis.com/auth/spreadsheets"],...(process.env.GOOGLE_SERVICE_ACCOUNT_JSON ? {credentials:JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_JSON)} : {})});
    const client=await auth.getClient();
    await client.request({url:"https://sheets.googleapis.com/v4/spreadsheets/"+encodeURIComponent(sheetId)+"/values/"+range+":append?valueInputOption=RAW&insertDataOption=INSERT_ROWS",method:"POST",timeout:15000,retry:false,data:{values:[row]}});
    return Response.json({ok:true});
  } catch { console.error("Registration could not be saved to Google Sheets.");return Response.json({error:"Registration unavailable"},{status:502}); }
}
