import styled from "styled-components";

export const AvatarStyle = styled.div`
    z-index: 2;
    box-shadow: 0 0 10px #efdd60;
    padding: 15px;
    color:${props => props.theme.colors.color};
    align-items: center;
    display: flex;
    
    > img {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        margin-right: 10px;
    }

    > span {
        align-items: center;
        padding: 5px;

        > h3 {
            display: flex;
            justify-content: center;
            align-items: center;
        }
    }


`;

export default AvatarStyle;