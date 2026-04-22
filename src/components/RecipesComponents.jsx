import Link from 'next/link'
import React from 'react'
import Image from "next/image";


const RecipesComponents = (props) => {
  const {recipes} = props
  // console.log(recipes);
  
  return (
    <div>
      <table className="table">
  <thead>
    <tr>
      <th scope="col">ID</th>
      <th scope="col">Name</th>
      <th scope="col">Image</th>
      <th scope="col">See more</th>
    </tr>
  </thead>
  <tbody>
    {
      recipes.recipes.map((r) => {
        return (
           <tr key={r.id}>
      <td>{r.id}</td>
      <td>{r.name}</td>
      <td><Image src={r.image}  width={50} 

  height={80} alt='recipe image'/></td>
      <td><Link href={`/recipes/${r.id}`} className='btn btn-dark'> See Details</Link></td>
    </tr>
        )
      })
    }
   
   
  </tbody>
</table>
    </div>
  )
}

export default RecipesComponents
