import React from 'react'
import { useParams } from 'react-router-dom'
const CategoryContainer = () => {
    let {category} = useParams();
  return (
    <h1>
      {category}
    </h1>
  )
}

export default CategoryContainer
