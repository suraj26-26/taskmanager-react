import React from "react";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Todo from "./components/Todo";
import About from "./components/About";
import styled from 'styled-components';

function App(){
  return(
    <Router>
      <Header />
      <Main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/todo" element={<Todo />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Main>
      <Footer />
    </Router>
  );
}

const Main = styled.main`
padding: 2rem;
min-height: calc(100vh-800px);
`;

export default App;
