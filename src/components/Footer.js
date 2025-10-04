import styled from 'styled-components';

const Footer = () => {
    return(
        <StyledFooter>
            <p>@ 2025 my todo app</p>
        </StyledFooter>
    );
};

const StyledFooter = styled.footer`
background: #333;
color: #fff;
padding: 1rem;
text-align: center;
position: relative;
bottom: 0;
width: 100%;
`;

export default Footer;