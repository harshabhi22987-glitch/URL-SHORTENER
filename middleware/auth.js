const {getUser} = require('../service/auth')
function checkforauthentication(req,res,next)
{
    req.user = null;
    const tokencookie = req.cookies?.token
    if(!tokencookie)
    {
        return next()
    }
  const user = getUser(tokencookie);
  req.user = user;
  return next();
}
function restrictTo(roles)
{
    return function(req,res,next)
    {
        if(!req.user) return res.redirect("/login");
        if(!roles.includes(req.user.role)) return res.end("UnAuthorized");
        return next();
    };
}

// async function restrictToLoggedinUserOnly(req,res,next)
// {
//     const userUid = req.cookies?.uid
//     if(!userUid) return res.redirect('/login')
//         const user = getUser(userUid)
//     if(!user) return res.redirect('/login')
//       req.user = user  
//     next()
// }
// async function restrictToLoggedinUserOnly(req,res,next)
// {
//     const token = req.cookies?.uid
//     if(!token) return res.redirect('/login')
//         const user = getUser(token)
//     if(!user) return res.redirect('/login')
//       req.user = user  
//     next()
// }
module.exports = {
    // restrictToLoggedinUserOnly
    checkforauthentication,
    restrictTo
}