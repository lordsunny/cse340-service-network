export const requireLogin = (req,res,next) => {
  if(!req.session?.user) { req.flash('error','Please log in first.'); return res.redirect('/login'); } next();
}
export const requireRole=role=>(req,res,next)=>{
  if(!req.session?.user) { req.flash('error','Please log in first.'); return res.redirect('/login'); }
  if(req.session.user.role_name!==role) { req.flash('error','You do not have permission to access this page.'); return res.redirect('/dashboard'); } next();
};
