// Server-side admin check (Cloudflare Pages Function). Never put a password in client code.
// Set in Cloudflare: ADMIN_EMAIL, ADMIN_SALT, ADMIN_PASSWORD_HASH = hex SHA-256(salt + ":" + password)
// Admin account (full access, no payments/restrictions) is provisioned for the owner email in ADMIN_EMAIL.
async function sha256(s){const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}
export async function onRequestPost({request,env}){
  if(!env.ADMIN_EMAIL||!env.ADMIN_SALT||!env.ADMIN_PASSWORD_HASH) return Response.json({ok:false,setupRequired:true,error:"Admin not configured on server"},{status:503});
  const {email,password}=await request.json().catch(()=>({}));
  const ok = typeof email==="string" && email.toLowerCase()===env.ADMIN_EMAIL.toLowerCase()
    && typeof password==="string" && (await sha256(env.ADMIN_SALT+":"+password))===env.ADMIN_PASSWORD_HASH.toLowerCase();
  return Response.json({ok,role:ok?"admin":null},{status:ok?200:401});
}
