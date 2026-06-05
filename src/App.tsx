import { useState } from 'react'
import './App.css'
import Accordion from './UI/Accordion';
import Modal from './UI/Modal';
import Tooltip from './UI/Tooltip';
import List from './components/List';
import InfiniteScroll from './components/InfiniteScroll';
import MultistepForm from './components/MultistepForm';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import StopWatch from './components/StopWatch';


// function AppContent(){
//   const{theme,dispatch} = useTheme();

//   return(
//     <div style={{
//       background:"var(--bg)",
//       color:"var(--text)",
//       height:"100vh",
//       padding:"20px"
//     }}>
//       <h1>{theme} mode</h1>
//       <button onClick={()=>dispatch({type:"TOGGLE"})}>Toggle</button>
//     </div>
//   )
// }

function App() {
  // const[open,setOpen] = useState(false);


  return (
   <div>
    {/* <ThemeProvider>

      <AppContent/>

      <style>
{`
  :root { --bg: white; --text: black; }
  [data-theme="dark"] { --bg: black; --text: white; }
`}
</style>
    </ThemeProvider> */}
       {/* <Accordion/> */}

       {/* <Tooltip text={"tooltip text"}>
          <div>This is a tooltip</div>
        </Tooltip> */}

        {/* Modal Implementation */}

       {/* <button onClick={()=>setOpen(true)}>Open</button>
       <Modal isOpen={open} onClose={()=>setOpen(false)}>
        <h2>My Modal</h2>
        <p>This is a modal create with portal</p>
        <button onClick={()=>setOpen(false)}>Close</button>
       </Modal> */}

       {/* <List/> */}

       {/* <InfiniteScroll/> */}

       {/* <MultistepForm/> */}

       {/* <StopWatch/> */}

       

    

</div>

  )
}

export default App
