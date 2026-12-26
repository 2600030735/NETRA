
import './App.css'
/*function App() {
  function showMessage(){
    alert("Welcome To React JS");
  }
  return(
    <div>
    <h1>Hello World!</h1>
    <button onClick={showMessage}>
    click Me 
    </button>
    </div>
  );
}
function App(){
  const currentDate = new Date();
  return(
    <div>
      <h2>Current Date and Time</h2>
      <p>{currentDate.toLocaleDateString()}</p>
      <p>{currentDate.toLocaleTimeString()}</p>
    </div>
  );
}
export default App;
function Student() {
return (
<div>
     <h2>Student Details</h2>
     <p>Name: Raj</p>
     <p>Course: B.Tech CSE</p>
     <p>University: KL University</p>
</div>
      );
}
export default Student;
function App() {
return (
<div>
     <h2>Student Details</h2>
     <p>Name: Raj</p>
     <p>Course: B.Tech CSE</p>
     <p>University: KL University</p>
</div>
      );
}
export default App;*/
function App(){
  return(
    <>
    <nav className="nav">
      <link to="/">Home</link>
      <link to="/about">About</link>
      <link to="/contact">Contact</link>
      </nav>
      <Routes>
        <Route path="/" element={<home/>}/>
        <Route path="/" element={<About/>}/>
        <Route path="/" element={<Contact/>}/>
      </Routes>
      </>
  )
}
