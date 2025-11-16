"use server";
import { auth, clerkClient } from "@clerk/nextjs/server";
import { Roles } from "../../../types/global";
import { revalidatePath } from "next/cache";

export async function setRole(formdata: FormData) {
    const { sessionClaims } = await auth();

    if (sessionClaims?.metadata.role !== "admin") {
        throw new Error("Noth authorized");
    }

    const client = await clerkClient();

    const id = formdata.get("id") as string;
    const role = formdata.get("role") as Roles;
    console.log(role);

    try {
        await client.users.updateUser(id, {
            publicMetadata: { role }
        })
        revalidatePath("/admin");
    } catch (err) {
        if(err instanceof Error){
            throw new Error(err.message);
        } else {
            throw new Error("Failed to set role");
        }
    }
}

export async function removeRole(formdata: FormData) {
    const { sessionClaims } = await auth();

    if (sessionClaims?.metadata.role !== "admin") {
        throw new Error("Noth authorized");
    }

    const client = await clerkClient();

    const id = formdata.get("id") as string;

    try {
        await client.users.updateUser(id, {
            publicMetadata: { role: null }
        })
        revalidatePath("/admin");
    } catch (err) {
        throw new Error("Failed to set role");

    }
}