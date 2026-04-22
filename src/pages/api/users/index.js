import User from "@/models/users";
import dbConnect from "@/lib/mongodb";

export default async function handler(req, res) {
  await dbConnect();
  // GET
  if (req.method === "GET") {
    const users = await User.find();
    return res.status(200).json(users);
  } // POST  create() / 201
}
