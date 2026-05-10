import React from 'react';

const App = () => {
  const submitHandler=(e)=>{
    e.preventDefault()
     console.log('submitted')
  }
  return (
    <div>
      <form onSubmit={(e)=>{
        submitHandler(e)
      }}>
        <input type='text' placeholder='enter ur name'></input>
      </form>
      <button>submit</button>
    </div>
  );
}

export default App;
App