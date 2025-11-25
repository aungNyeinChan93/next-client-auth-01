import { RegisterType } from '@/lib/zod-schema/register-schema';



export async function registerAction(registerDto: RegisterType) {
    const response = await fetch(`http://localhost:3001/auth/register`, {
        method: 'POST',
        headers: {
            'Content-Type': "application/json"
        },
        body: JSON.stringify(registerDto)
    })
    const result = await response.json();
    if (!response.ok) throw new Error(JSON.stringify(result, null, 2))
    return result;
}