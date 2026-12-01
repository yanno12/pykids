import Stripe from 'stripe';
import {createClient} from '@supabase/supabase-js';
export function clients(){return {stripe:new Stripe(process.env.STRIPE_SECRET_KEY),db:createClient(process.env.SUPABASE_URL,process.env.SUPABASE_SERVICE_ROLE_KEY,{auth:{persistSession:false}})}}
export async function identity(req,db){const token=req.headers.authorization?.match(/^Bearer (.+)$/i)?.[1];if(!token)throw Error('Unauthorized');const {data,error}=await db.auth.getUser(token);if(error||!data.user)throw Error('Unauthorized');const {data:blocked,error:e}=await db.from('suspended').select('id').eq('id',data.user.id).maybeSingle();if(e||blocked)throw Error('Unauthorized');return data.user}
export async function save(db,sub){const id=sub.metadata.parent_id;if(!id)throw Error('Missing owner');const item=sub.items.data[0];const end=sub.current_period_end??item?.current_period_end;const {error}=await db.from('billing_subscriptions').upsert({parent_id:id,provider_id:sub.id,customer_id:String(sub.customer),status:sub.status,trial_end:sub.trial_end?new Date(sub.trial_end*1000).toISOString():null,period_end:end?new Date(end*1000).toISOString():null,cancel_at_period_end:sub.cancel_at_period_end},{onConflict:'parent_id'});if(error)throw error}

// Recover only subscriptions whose server-created metadata matches the authenticated parent.
export async function recover(stripe,db,user,row,sessionId){
 const candidates=new Map();
 function add(sub){if(sub?.metadata?.parent_id===user.id)candidates.set(sub.id,sub)}
 if(sessionId){if(typeof sessionId!=='string'||!/^cs_[A-Za-z0-9_]+$/.test(sessionId))throw Error('Invalid checkout session');const session=await stripe.checkout.sessions.retrieve(sessionId,{expand:['subscription']});if(session.client_reference_id!==user.id)throw Error('Unauthorized');if(session.status==='complete')add(session.subscription)}
 if(row?.provider_id)add(await stripe.subscriptions.retrieve(row.provider_id));
 if(![...candidates.values()].some(s=>['trialing','active'].includes(s.status))){
  // Search may be eventually consistent; email lookup is only discovery, never ownership proof.
  const found=await stripe.subscriptions.search({query:`metadata['parent_id']:'${user.id}'`,limit:100});for(const s of found.data)add(s);
  if(user.email){for await(const c of stripe.customers.list({email:user.email,limit:100})){for await(const s of stripe.subscriptions.list({customer:c.id,status:'all',limit:100}))add(s)}}
 }
 const all=[...candidates.values()].sort((a,b)=>Number(['trialing','active'].includes(b.status))-Number(['trialing','active'].includes(a.status))||b.created-a.created);
 if(!all.length)return null;const sub=all[0];await save(db,sub);const {data,error}=await db.from('billing_subscriptions').select('*').eq('parent_id',user.id).single();if(error)throw error;return data;
}
