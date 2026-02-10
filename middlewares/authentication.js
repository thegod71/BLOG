const { validateToken } = require("../services/authentication");

function checkForAuthenticationCookie(cookieName) {
  // this is a middleware function that checks for the presence of an authentication cookie and validates it
  return function (req, res, next) {
    const tokenCookieValue = req.cookies[cookieName];

    if (!tokenCookieValue) {
      return next();
    }
    try {
      const userPayload = validateToken(tokenCookieValue);
      req.user = userPayload;
    } catch (error) {}
    return next();
  };
}
module.exports = {
  checkForAuthenticationCookie,
};
