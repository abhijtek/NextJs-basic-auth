
export default async function  UserProfilePage({params}:any){
    const id = await params;
    return (
        <div  className="min-h-screen flex  flex-col items-center justify-center text-4xl">
            <h1>Profile</h1>
      <h1 className="text-white text-4xl">{id.id}</h1>
        </div>
    )
}