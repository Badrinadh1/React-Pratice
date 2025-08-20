import About from "./About"
function Heading(props) {
 
  return (
    <>
    <h2> This is Heading.jsx File heading</h2>
    <About title={props.title} content={props.content}/>
    </>
 
  )
}

export default Heading
