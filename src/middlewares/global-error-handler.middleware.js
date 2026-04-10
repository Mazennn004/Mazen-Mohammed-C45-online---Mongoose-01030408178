const globalErrorHandler = (err,req, res, next) => {
res.status(err.cause?.status || 500).json({status:"fail",message:`${err.message}`,stack:`${err.stack}`})
};

export default globalErrorHandler