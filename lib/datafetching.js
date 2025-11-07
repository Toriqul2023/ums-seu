

export default async  function datafetchings(){
    const result=await fetch(`http://localhost:4000/`)
    return result.json()
}