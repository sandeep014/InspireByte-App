import styled, { css, keyframes } from 'styled-components'

import { theme } from '../../lib'

const fadeIn = keyframes`
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
`

const Container = styled.div`
  flex-direction: ${props => props.flexDir ? props.flexDir : 'row'};
  align-items: ${props => props.itemsAlign ? props.itemsAlign : 'center'};
  align-self: ${props => props.selfAlign && props.selfAlign};
  justify-content: ${props => props.contentJustify ? props.contentJustify : 'flex-start'};
  margin: ${props => props.marg ? props.marg : 0};
  padding: ${props => props.pad ? props.pad : 0};
  border-radius: ${props => props.hasRadius ? props.hasRadius : 0};
  background-color: ${props => props.bg ? props.bg : 'transparent'};
  height: ${props => props.ht ? props.ht : 'auto'};
  min-height: ${props => props.minHt ? props.minHt : 'auto'};
  max-height: ${props => props.maxHt ? props.maxHt : 'auto'};
  width: ${props => props.wid ? props.wid : 'auto'};
  min-width: ${props => props.minWid ? props.minWid : 'auto'};
  max-width: ${props => props.maxWid ? props.maxWid : 'auto'};
  cursor: ${props => props.pointer ? 'pointer' : 'auto'};
  position: ${props => props.pos ? props.pos : 'static'};
  z-index: ${props => props.zIndex ? props.zIndex : 'auto'};
  transition: background 0.3s;

  ${props => props.pointer && css`
    cursor: pointer;

    &:hover {
      background-color: #f1f1f1
    }

    p {
      cursor: pointer
    }
  `}

  ${props => props.innerScroll && css`
    overflow-y: scroll;
  `}

  ${props => props.hasFlex && css`
    display: flex;
    flex: 1;
  `};

  ${props => props.wrap && css`
    flex-wrap: wrap
  `};

  ${props => props.borderBottom && css`
    border-bottom: 1px solid #ddd;
  `};

  ${props => props.borderTop && css`
    border-top: 1px solid #ddd;
  `};

  ${props => props.borderRight && css`
    border-right: 1px solid #ddd;
  `};

  ${props => props.borderLeft && css`
    border-left: 1px solid #ddd;
  `};

  ${props => props.fullBorder && css`
    border: 1px solid ${theme.BLUE_1};
  `};

  ${props => props.hasFade &&
    css`
      animation: ${fadeIn} 0.3s linear;
    `
  }
`

export default Container
