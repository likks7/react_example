import React from 'react'

function Welcome(props) {
    
  return (<div> 
    {props.name}{" "}
    {props.address}
  </div>
  );
}

export default Welcome;
