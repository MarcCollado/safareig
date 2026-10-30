import React from 'react';
import 'normalize.css';

import GlobalStyles from '../utils/styles';

const Layout = ({ children }) => (
  <>
    <GlobalStyles />
    {children}
  </>
);

export default Layout;
