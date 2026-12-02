import bcrypt from 'bcrypt';
import {createUser,authenticateUser,getAllUsers} from '../models/users.js';
export const showUserRegistrationForm=(req,res)=>res.render('register',{title:'Register'});
export const showLoginForm=(req,res)=>res.render('login',{title:'Login'});
const text=value=>typeof value==='string'?value.trim():'';
export async function processUserRegistrationForm(req,res,next) {
  const name=text(req.body.name),email=text(req.body.email).toLowerCase(),password=req.body.password;
  if(name.length<2 || name.length>150 || email.length>255 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || typeof password!=='string' || password.length<7 || Buffer.byteLength(password)>72) {
    req.flash('error','Enter a valid name, email and password (7–72 bytes).'); return res.redirect('/register');
  }
  try { await createUser(name,email,await bcrypt.hash(password,12)); req.flash('success','Registration successful. Please log in.'); res.redirect('/login'); }
  catch(error) { if(error.code==='23505') { req.flash('error','Email is already registered.'); return res.redirect('/register'); } next(error); }
}
export async function processLoginForm(req,res,next) {
  try {
    const email=text(req.body.email).toLowerCase(),password=req.body.password;
    const user=typeof password==='string' && Buffer.byteLength(password)<=72 && email.length<=255 ? await authenticateUser(email,password):null;
    if(!user) { req.flash('error','Invalid email or password.'); return res.redirect('/login'); }
    req.session.regenerate(error=>{ if(error)return next(error); req.session.user=user; req.session.save(error=>{ if(error)return next(error); req.flash('success','Login successful.'); res.redirect('/dashboard'); }); });
  } catch(error) { next(error); }
}
export function processLogout(req,res,next) {
  req.session.destroy(error=>{ if(error)return next(error); res.clearCookie('sn_session',{path:'/'}); req.flash('success','Logout successful.'); res.redirect('/login'); });
}
export {requireLogin, requireRole} from '../middleware/auth.js';
export function showDashboard(req,res) {
  const {name,email,role_name}=req.session.user; res.render('dashboard',{title:'Dashboard',name,email,role_name});
}
export async function showUsers(req,res,next) {
  try { res.set('Cache-Control','no-store'); res.render('users',{title:'Registered Users',users:await getAllUsers()}); } catch(error) { next(error); }
}
