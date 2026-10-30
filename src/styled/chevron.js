import React from 'react';
import styled from 'styled-components';

import BlueChevron from '../../content/assets/chevron-blue.svg';
import GrayChevron from '../../content/assets/chevron-gray.svg';
import BlackChevron from '../../content/assets/chevron-black.svg';

// Decorative, hidden from screen readers
const Chevron = ({ color }) => {
  switch (color) {
    case 'gray':
      return <GrayChevron aria-hidden="true" />;
    case 'black':
      return <BlackChevron aria-hidden="true" />;
    default:
      return <BlueChevron aria-hidden="true" />;
  }
};

const styledChevron = styled(Chevron)`
  // Chevron svg styles controlled through Featured & Simple LinkContainer
`;

export default styledChevron;
