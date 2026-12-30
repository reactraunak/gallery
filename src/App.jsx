import { useEffect, useState } from 'react';
import axios from 'axios'
import {ChevronLeft , ChevronRight} from 'lucide-react';
import ImageCard from './components/ImageCard';

function App() {

  const [userData , setuserData] = useState([]);
  const [next , setnext] = useState(2);


  const getData = async()=>{
   const response  = await axios.get(`https://picsum.photos/v2/list?page=${next}&limit=21`);

   setuserData(response.data);
   console.log(response.data);
  }

    useEffect(function(){
      getData()
    },[next])


  let printUserData = <h1 className='text-gray-100 text-lg absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>Loading...</h1>
  if(userData.length>0){
    printUserData = userData.map(function(elem ,idx){
      return <ImageCard key={elem.id} elem={elem}/>
    })
  }
  return (
    <div className='mb-30' >
      <div>
        <h1 className='flex ml-15 pt-10 text-2xl sm:text-5xl font-semibold '>ART GALLERY</h1>
      </div>
     <div className=' m-4 sm:10 columns-3 sm:columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4 p-6 '>
        {printUserData}
     </div>
     <div className='flex justify-center items-center gap-5'>
      <button
        onClick={()=>{
          if(next>2){
            setnext(next-1)
          }
        }}
       className='flex px-3 py-1 transition-transform duration-150 active:scale-95 bg-amber-500 text-black font-bold-200 rounded-2xl '>
        <span><ChevronLeft color="#000000" /></span> Prev
      </button>
      <h1>{next}</h1>
      <button
        onClick={()=>{
          setnext(next+1)
        }}
       className='flex px-3 py-1 bg-amber-500 transition-transform duration-150 active:scale-95 text-black font-bold-200 rounded-2xl'>
        Next <span><ChevronRight color="#000000" /></span>
      </button>
     </div>
    </div>
  )
}

export default App
