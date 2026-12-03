const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL

export async function ApplyToAJob(data) {
    const res = await fetch(`${BASE_URL}/applications`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
    return res.json()
}