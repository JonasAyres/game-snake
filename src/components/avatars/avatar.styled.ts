import styled from "styled-components";
import PointsModel from "../../models/pointsModel";

export const AvatarStyle = styled.div<PointsModel>`
    z-index: 2;
    box-shadow: 0 0 10px ${p => p.indice == 0 ?
        p.theme.ranks.first : p.indice == 1 ?
        p.theme.ranks.second : p.indice == 2 ?
        p.theme.ranks.third : p.theme.ranks.others
    };
    padding: 15px;
    color:${props => props.theme.colors.color};
    align-items: center;
    display: flex;
    justify-content: space-between;
    border-radius: 10px;
    gap: 10px;
    
    > img {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        margin-right: 10px;
    }

    > span {
        flex-grow: 6;
        align-items: center;
        padding: 5px;

        > h3 {
            display: flex;
            justify-content: center;
            align-items: center;
        }
    }

    > div{
        //flex-grow: 1;
        align-items: center;
        justify-content: flex-end;
        display: flex;
        
        > span{
            justify-content: center;
            > h3 {
                display: flex;
                justify-content: center;
            }
        }
    }


`;

export default AvatarStyle;