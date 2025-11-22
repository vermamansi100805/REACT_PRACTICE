import React from 'react'
import ContactForm from './components/ContactForm'
// import CssInJs from './components/CssInJs'
//limitation of inline styles -> we can't use pseudo selectors,media queries,keyframes ,etc.
// let styles = {
//   background:"#673AB7",
//   color:"#111",
//   fontSize:20,
//   margin:10,
// }//custom css
// import styled from 'styled-components';
// const H1 = styled.h1`
//   color:red;
//   font-size:20px
// `;
// const H2 = styled.h2`
//   color:blue;
//   font-size:18px
// `;
// const Form = styled.form`
//   width:500px;
//   background-color:#eee;
//   color:white;
//   padding:10px;
//   margin:20px;
// `;
// const Input = styled.input`
//   width:100%;
//   padding:10px;
//   border:1px solid #efefef;
// `;
// const Button = styled.button`
//   background:purple;
//   padding:10px;
//   margin:10px 0;
//   border:none;
//   color:#fff;
// `;
const App = () => {
  return (
    <div className='title'>
      {/* <H1>hello h1 style is coming from styled component</H1>
      <H2>hello h1 style is coming from styled component</H2>
      <Form>
        <Input type="text" placeholder='enter username' />
        <Button>View more</Button>
      </Form>
      <CssInJs/> */}
      <ContactForm color="#111"/>
    </div>
  )
}

export default App
