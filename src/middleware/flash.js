import {randomBytes} from 'node:crypto';
const messages=new Map();
const ttl=300000;
const flash = (req,res,next) => {
  const now=Date.now();
  for(const [key,value] of messages) if(value.expires<=now) messages.delete(key);
  const token=(req.headers.cookie||'').match(/(?:^|;\s*)sn_flash=([a-f0-9]{48})(?:;|$)/)?.[1];
  const entry=token && messages.get(token);
  res.locals.flashMessages=entry?.messages||[];
  const options={httpOnly:true,sameSite:'lax',secure:req.secure,path:'/'};
  if(token) { messages.delete(token); res.clearCookie('sn_flash',options); }
  let pending;
  req.flash=(type,message)=>{ if(!pending) { pending=randomBytes(24).toString('hex'); if(messages.size>=10000) messages.delete(messages.keys().next().value); messages.set(pending,{expires:now+ttl,messages:[]}); res.cookie('sn_flash',pending,{...options,maxAge:ttl}); } messages.get(pending).messages.push({type,message}); };
  next();
}

export default flash;
