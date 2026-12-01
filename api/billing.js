export default function handler(req,res){res.setHeader('Cache-Control','no-store');return res.status(410).json({error:'Billing is disabled. PyKids is free.'});}
