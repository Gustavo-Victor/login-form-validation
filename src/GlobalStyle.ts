import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
    *, *::after, *::before {
        margin: 0; 
        padding: 0;
        box-sizing: border-box;
    }

    body {
        background-color: #82259C; 
        color: #000;
        font-family: "Open Sans", sans-serif;

        input, button {
            border: none; 
            outline: none; 
        }

        a {
            text-decoration: none;
        }

        li {
            list-style: none;
        }
    }
`;
