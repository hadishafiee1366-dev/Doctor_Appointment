import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { jwtVerify, SignJWT } from "jose";
import connectToDatabase from "@/lib/mongodb";
import User from "@/models/User";

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "fallback_secret_key_change_me"
);

export async function POST(request: Request) {

    try{

        const { role } = await request.json();

        if(role!=="doctor" && role!=="patient"){

            return NextResponse.json(
                {error:"Role Invalid"},
                {status:400}
            );

        }

        const cookieStore=await cookies();

        const token=cookieStore.get("auth_token")?.value;

        if(!token){

            return NextResponse.json(
                {error:"Unauthorized"},
                {status:401}
            );

        }

        const {payload}=await jwtVerify(token,JWT_SECRET);

        await connectToDatabase();

        const user=await User.findById(payload.userId);

        if(!user){

            return NextResponse.json(
                {error:"User not found"},
                {status:404}
            );

        }

        user.role=role;

        await user.save();

        const newToken=await new SignJWT({

            userId:user._id.toString(),

            mobile:user.mobile,

            role:user.role,

            isProfileComplete:user.isProfileComplete

        })

        .setProtectedHeader({alg:"HS256"})

        .setExpirationTime("7d")

        .sign(JWT_SECRET);

        cookieStore.set({

            name:"auth_token",

            value:newToken,

            httpOnly:true,

            secure:process.env.NODE_ENV==="production",

            sameSite:"lax",

            path:"/",

            maxAge:7*24*60*60

        });

        return NextResponse.json({

            success:true,

            role:user.role

        });

    }

    catch{

        return NextResponse.json(

            {error:"Server Error"},

            {status:500}

        );

    }

}