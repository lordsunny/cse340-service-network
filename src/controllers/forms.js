export const validId = value => /^\d+$/.test(String(value)) && Number(value)>0 && Number(value)<=2147483647;
export const field = (body,key) => typeof body[key]==='string' ? body[key].trim() : '';
export const notFound = res => res.status(404).render('error',{title:'Not found',message:'The requested record does not exist.'});
