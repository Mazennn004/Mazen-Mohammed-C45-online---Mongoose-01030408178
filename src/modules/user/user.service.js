import { User } from "../../DB/models/user.model.js";

export const signUpService = async (body) => {
  const newUser = new User(body);
  const user = await newUser.save();

  return { user };
};

export const logInService = async (body) => {
  const { email, password } = body;
  const user = await User.findOne(
    { email, password },
    { name: 1, email: 1, age: 1, phone: 1 },
  );
  if (!user) throw new Error("user not found", { cause: { status: 404 } });
  return { user };
};

export const updateLoggedUserDataService = async (params, body) => {
  if (!params._id)
    throw new Error("Please provide the id", { cause: { status: 400 } });
  const { _id } = params;
  if (body.email) {
    const { email } = body;
    const user = await User.findOne({ email });
    if (user)
      throw new Error("User already exists", { cause: { status: 409 } });
  }
  const newUser = await User.findByIdAndUpdate(_id, body, {
    returnDocument:"after",
    runValidators: true,
  });
  if (!newUser) throw new Error("user not found", { cause: { status: 404 } });
  return { user: newUser };
};

export const deleteLoggedInUserService = async (params) => {
  if (!params._id) throw new Error("please provide _id ", { cause: { status: 400 } });
  const{_id}=params;
const user= await User.findByIdAndDelete(_id);
if(!user) throw new Error("user not found",{cause:{status:404}})
return {deletedUser:user}
};

export const getLoggedinUserData=async(params)=>{
    if(!params._id) throw new Error("please provide _id" ,{cause:{status:400}})
        const{_id}=params;
    const user=await User.findById(_id);
    if(!user) throw new Error("user not found" ,{cause:{status:404}}) 
        return {user}
}