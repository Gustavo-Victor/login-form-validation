import styled from "styled-components"; 


export const Wrapper = styled.div`
    width: 100%; 
    height: auto;
    min-height : 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
`

export const FormTitle = styled.h2`
    font-weight: 500;
    font-size: 2.3rem; 
    color: #82259C; 
    margin-bottom: 1.1rem; 
`

export const FormContainer = styled.div`
    background-color: #fff;
    border-radius: 10px;
    box-shadow: 1px 3px 4px rgba(0,0,0,0.3);
    padding: 1.5rem 1.3rem 1.3rem; 
    width: 85%; 
    max-width: 400px; 
    
    form {
        width: 100%; 
        display: flex; 
        flex-direction: column;
        gap: 23px;
        
        input, button {
            display: inline-block;
            width: 100%; 
            flex: 1;
            font-size: 0.9rem; 
        }
    }
`;


export const FormGroup = styled.div`
    width: 100%; 
    flex: 1;
    position: relative; 
`; 

export const ErrorText = styled.span`
    position: absolute; 
    color: #9e3f3f;
    font-size: 10px;
    left: 12px; 
    bottom: -14px;
`;



