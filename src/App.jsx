import {useState, useEffect} from "react"
function App(){
  const [gifs,setGifs] = useState()
  const [url,setUrl] = useState("api.giphy.com/v1/gifs/trending")
  const [apikey,setApikey] = useState("n9CnolfQ20q4JoMYYlgcjJcUbX2swEsb")
  const [loading,setLoading] = useState(true)

  async function fetchGifs(){
    const params = new URLSearchParams("api_key",apikey)
    console.log(params)
    const response = await fetch(url+`?${params}`,{
      method:"GET",
    })
    const data = response.json()
    console.log(data)
    setGifs(()=>data)
  }
  useEffect(()=>{
    if (loading){
      fetchGifs()
    }
    setLoading(false)
  },[loading])
  return(
    <div>
      {gifs && Object.keys(gifs).map((gif,index)=>(
        <img key={index} src={gif.url} alt="" srcset="" />
      ))}
    </div>
  )
}

export default App