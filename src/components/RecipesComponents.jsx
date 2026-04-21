import React from 'react'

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
    </tr>
  </thead>
  <tbody>
    {
      recipes.recipes.map((r) => {
        return (
           <tr key={r.id}>
      <td>{r.id}</td>
      <td>{r.name}</td>
      <td><img src={r.image} width="80" /></td>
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
