import { MongoClient,ServerApiVersion } from "mongodb";
const uri = "mongodb+srv://Seu:o4pJCqZ5JLCmFm1z@cluster0.uaiap.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

const client = new MongoClient(uri, {
    serverApi: {
      version: ServerApiVersion.v1,
      strict: true,
      deprecationErrors: true,
    }
  });
export async function GET(req,res) {
    await client.connect();
    const database = client.db("profile");
    const userCode=database.collection("userCode");
 const result=await userCode.find().toArray()
   
    return Response.json(result)
  }