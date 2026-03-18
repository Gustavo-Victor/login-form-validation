import styled from "styled-components";

export const Btn = styled.button`
    background-color: #782090;
    color: #fff; 
    font-weight: 500; 
    padding: 12px 0; 
    border-radius: 20px;
    transition: all 0.1s ease; 
    cursor: pointer;

    &:hover {
        background-color: #5d1970;
    }

    &:disabled {
        cursor: not-allowed;
        opacity: 0.8; 

        &:hover, &:active {
            background-color: #782090;
        }
    }
`;