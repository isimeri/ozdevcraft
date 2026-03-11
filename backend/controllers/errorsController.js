const crypto = require('crypto');
const {formatDateTime} = require("../utils");
const {getAllErrors, getErrorByHash, getErrorById, createError, updateErrorCount, updateErrorIsResolved} = require("../db/queries");


function createErrorHash(message, stack) {
  return crypto
    .createHash("sha256")
    .update(message + stack)
    .digest("hex");
}

exports.errorsGet = async (req, res, next) => {
  try {
    const errors = await getAllErrors();

    if(!errors){
      throw new Error("Could not get errors.");
    }

    const response = errors.map(e => {

      const newErr = {
        id: e.id,
        message: e.message,
        stack: e.stack,
        name: e.name,
        hash: e.hash,
        count: e.count,
        statusCode: e.status_code,
        route: e.route,
        method: e.method,
        userId: e.user_id,
        ip: e.ip,
        userAgent: e.user_agent,
        source: e.source,
        lineno: e.lineno,
        colno: e.colno,
        componentStack: e.component_stack,
        url: e.url,
        // lastSeen: e.last_seen,
        lastSeen: formatDateTime(e.last_seen),
        createdAt: formatDateTime(e.created_at),
        isResolved: e.is_resolved
      }
      return newErr;
    });

    res.json(response);

  } catch (err) {
    next(err);
  }
}
exports.singleErrorGet = async (req, res, next) => {
  
}
exports.frontendErrorPost = async (req, res, next) => {
  // verifica daca gasesti hashul in db
  const err = req.body;
  let errorId;
  const hash = createErrorHash(err.message, err.stack);

  try{
    const errObj = await getErrorByHash(hash);

    // daca exista
    if(errObj){
      // faci update la count
      await updateErrorCount(errObj.id, errObj.count+1);
      errorId = errObj.id

    } else {
      // daca nu, creezi eroare noua
      const errorData = {
        message: err.message,
        type: err.type,
        stack: err.stack,
        name: err.name,
        hash: hash,
        route: req.originalUrl,
        method: req.method,
        userId: req.user?.id || null,
        ip: req.ip,
        userAgent: req.headers["user-agent"],
        createdAt: new Date()
      };

      await createError(errorData);
      const errObj = await getErrorByHash(hash);
      errorId = errObj.id;

      // console.log("uite eroru", errorData);
    }

    res.status(200).json({
      success: true,
      errorId: errorId
    });
  } catch (err){
    next(err);
  }
}
exports.backendErrorPost = async (err, req, res, next) => {
  // console.log("suntem in index.js error handler", err);
  const hash = createErrorHash(err.message, err.stack);
  const errObj = await getErrorByHash(hash);

  const status = err.statusCode || 500;

  if(errObj){
    // faci update la count
    await updateErrorCount(errObj.id, errObj.count+1);

  } else {
    // eroare noua
    const errorData = {
      message: err.message,
      stack: err.stack,
      name: err.name,
      hash: hash,
      statusCode: status,
      route: req.originalUrl,
      method: req.method,
      userId: req.user?.id || null,
      ip: req.ip,
      userAgent: req.headers["user-agent"],
      createdAt: new Date()
    };

    await createError(errorData);

    // console.log("uite eroru", errorData);
  }

  res.status(status).json({
    success: false,
    message: err.message || "Something went wrong."
  });
}
exports.errorPut = async (req, res, next) => {
  // va fi folosit doar pt update pe is_resolved, nu si count
  const id = req.params.id;
  const isResolved = req.body.isResolved;
  try {
    await updateErrorIsResolved(id, isResolved);
    // console.log(id, isResolved);

    res.json({success: true, message: "Error updated successfully."});
  } catch (err) {
    next(err);
  }
}
exports.errorDelete = async (req, res, next) => {
  
}