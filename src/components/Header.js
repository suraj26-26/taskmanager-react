import React from "react";
import styled from 'styled-components';
import { Link } from 'react-router-dom';

const Header = () => {
    return(
        <StyledHeader>
            <h1>My To-do List</h1>
            <nav>
                <NavList>
                    <NavItem>
                        <StyledLink to="/">Home</StyledLink>
                    </NavItem>
                    <NavItem>
                        <StyledLink to="/todo">To-do-List</StyledLink>
                    </NavItem>
                    <NavItem>
                        <StyledLink to="/about">About</StyledLink>
                    </NavItem>
                </NavList>
            </nav>
        </StyledHeader>
    );
};

const StyledHeader = styled.header`
background: #333;
color: #fff;
padding: 1rem;
text-align:center;
`;

const NavList = styled.ul`
list-style: none;
padding: 0;
display: flex;
justify-content: center;
`;

const NavItem = styled.li`
margin: 0 1rem;
`;

const StyledLink = styled(Link)`
color: #fff;
text-decoration: none;
&:hover {
text-decoration: underline;
  }
`;

export default Header;