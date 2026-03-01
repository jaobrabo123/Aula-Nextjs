export default async function PostById({
    params
}: {
    params: Promise<{id: string}>
}) {

    await new Promise(resolve => setTimeout(resolve, 4000))
    const { id } = await params;

    return (
        <div>
            <h1>Detalhes do Post: {id}</h1>
        </div>
    )
}