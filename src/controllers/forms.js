export const validId = value => /^\d+$/.test(String(value)) && Number(value)>0 && Number(value)<=2147483647;
export const field = (body,key) => typeof body[key]==='string' ? body[key].trim() : '';
export const notFound = res => res.status(404).render('error',{title:'Not found',message:'The requested record does not exist.'});
export function validateName(name,max) { return name.length>=3 && name.length<=max ? [] : [`Name must contain 3–${max} characters.`]; }
