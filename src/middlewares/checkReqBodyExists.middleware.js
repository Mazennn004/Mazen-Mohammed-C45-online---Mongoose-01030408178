export const checkReqBodyExists=async(req,res,next)=>{
if(!req.body) throw new  Error("Please provide a body ",{cause:{status:400}})
    next();
}