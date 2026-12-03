import {formErrors} from '../middleware/validation.js';
import {getVolunteerProjects} from '../models/volunteers.js';
import bcrypt from 'bcrypt';
import {createUser,authenticateUser,getAllUsers} from '../models/users.js';
const showAuthForm = (req, res, view, title) => {
  res.set('Cache-Control', 'no-store');
  if (req.session.user) return res.redirect('/dashboard');
  return res.render(view, { title, user: null, isLoggedIn: false });
}
export const showUserRegistrationForm = (req, res) => showAuthForm(req, res, 'register', 'Register');
export const showLoginForm = (req, res) => showAuthForm(req, res, 'login', 'Login');
const text=value=>typeof value==='string'?value.trim():'';
export const processUserRegistrationForm = async (req,res,next) => {
  const {name: rawName, email: rawEmail, password} = req.body || {};
  const name=text(rawName),email=text(rawEmail).toLowerCase();
  if(formErrors(req).length || name.length<2 || name.length>150 || email.length>255 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || typeof password!=='string' || password.length<7 || Buffer.byteLength(password)>72) {
    req.flash('error','Enter a valid name, email and password (7–72 bytes).'); return res.redirect('/register');
  }
  try { await createUser(name,email,await bcrypt.hash(password,12)); req.flash('success','Registration successful. Please log in.'); res.redirect('/login'); }
  catch(error) { if(error.code==='23505') { req.flash('error','Email is already registered.'); return res.redirect('/register'); } if (['42P01','42703','23502'].includes(error.code)) { req.flash('error','Account database is not ready. Please contact the site administrator.'); return res.redirect('/register'); } next(error); }
}
export const processLoginForm = async (req,res,next) => {
  try {
    const email=text(req.body?.email).toLowerCase(),password=req.body?.password;
    const user=!formErrors(req).length && typeof password==='string' && Buffer.byteLength(password)<=72 && email.length<=255 ? await authenticateUser(email,password):null;
    if(!user) { req.flash('error','Invalid email or password.'); return res.redirect('/login'); }
    req.session.regenerate(error=>{ if(error)return next(error); req.session.user=user; req.session.save(error=>{ if(error)return next(error); req.flash('success','Login successful.'); res.redirect('/dashboard'); }); });
  } catch(error) { if (['42P01','42703'].includes(error.code)) { req.flash('error','Account database is not ready. Please contact the site administrator.'); return res.redirect('/login'); } next(error); }
}
export const processLogout = (req,res,next) => {
  req.session.destroy(error=>{ if(error)return next(error); res.clearCookie('sn_session',{path:'/'}); req.flash('success','Logout successful.'); res.redirect('/login'); });
}
export {requireLogin, requireRole} from '../middleware/auth.js';
export const showDashboard = async (req,res,next) => {
  try {
    const {name,email,role_name,user_id}=req.session.user;
    res.set('Cache-Control','no-store');
    res.render('dashboard',{title:'Dashboard',name,email,role_name,volunteerProjects:await getVolunteerProjects(user_id)});
  } catch(error) { next(error); }
}
export const showUsers = async (req,res,next) => {
  try { res.set('Cache-Control','no-store'); res.render('users',{title:'Registered Users',users:await getAllUsers()}); } catch(error) { next(error); }
}
