import React from 'react'

const Component = (props) => {
  return (
    <div>
        <p><strong>Title:{props.title}</strong></p>
        <p><strong>Duration:{props.duration}</strong></p>
        <p><strong>Price:{props.price}</strong></p>
    </div>
  )
}

export default Component