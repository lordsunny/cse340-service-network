import db from './db.js';
import bcrypt from 'bcrypt';
export const createUser = async (name,email,passwordHash) => {
  const result=await db.query(`INSERT INTO public.users(name,email,password_hash,role_id) VALUES ($1,$2,$3,(SELECT role_id FROM public.roles WHERE role_name='user')) RETURNING user_id`,[name,email,passwordHash]);
  if(!result.rows.length) throw new Error('User creation failed');
  return result.rows[0].user_id;
}
const findUserByEmail = async (email) => {
  const result=await db.query('SELECT u.user_id,u.name,u.email,u.password_hash,r.role_name FROM public.users u JOIN public.roles r ON u.role_id=r.role_id WHERE u.email=$1',[email]);
  return result.rows[0] || null;
}
const verifyPassword=(password,hash)=>bcrypt.compare(password,hash);
export const authenticateUser = async (email,password) => {
  const user=await findUserByEmail(email);
  if(!user || !(await verifyPassword(password,user.password_hash))) return null;
  const {password_hash,...safeUser}=user;
  return safeUser;
}
export const getAllUsers = async () => {
  const result=await db.query('SELECT u.user_id,u.name,u.email,r.role_name FROM public.users u JOIN public.roles r ON u.role_id=r.role_id ORDER BY u.name,u.user_id');
  return result.rows;
}
