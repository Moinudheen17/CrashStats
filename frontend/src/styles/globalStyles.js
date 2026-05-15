// Common styles that can be reused across components
import theme from './theme';

export const buttonStyles = {
  primary: {
    backgroundColor: theme.colors.primary,
    color: 'white',
    border: 'none',
    borderRadius: theme.borderRadius.medium,
    padding: '12px 20px',
    fontSize: '16px',
    fontWeight: theme.typography.fontWeightMedium,
    cursor: 'pointer',
    transition: theme.transitions.default,
    boxShadow: theme.shadows.small,
    '&:hover': {
      backgroundColor: '#303f9f',
      boxShadow: theme.shadows.medium,
    },
  },
  secondary: {
    backgroundColor: 'transparent',
    color: theme.colors.primary,
    border: `1px solid ${theme.colors.primary}`,
    borderRadius: theme.borderRadius.medium,
    padding: '11px 20px',
    fontSize: '16px',
    fontWeight: theme.typography.fontWeightMedium,
    cursor: 'pointer',
    transition: theme.transitions.default,
    '&:hover': {
      backgroundColor: 'rgba(63, 81, 181, 0.08)',
    },
  },
  danger: {
    backgroundColor: theme.colors.error,
    color: 'white',
    border: 'none',
    borderRadius: theme.borderRadius.medium,
    padding: '12px 20px',
    fontSize: '16px',
    fontWeight: theme.typography.fontWeightMedium,
    cursor: 'pointer',
    transition: theme.transitions.default,
    '&:hover': {
      backgroundColor: '#d32f2f',
    },
  },
  success: {
    backgroundColor: theme.colors.success,
    color: 'white',
    border: 'none',
    borderRadius: theme.borderRadius.medium,
    padding: '12px 20px',
    fontSize: '16px',
    fontWeight: theme.typography.fontWeightMedium,
    cursor: 'pointer',
    transition: theme.transitions.default,
    '&:hover': {
      backgroundColor: '#388e3c',
    },
  },
};

export const inputStyles = {
  standard: {
    width: '100%',
    padding: '12px 16px',
    margin: '8px 0',
    border: `1px solid ${theme.colors.border}`,
    borderRadius: theme.borderRadius.medium,
    fontSize: '16px',
    transition: theme.transitions.default,
    outline: 'none',
    '&:focus': {
      borderColor: theme.colors.primary,
      boxShadow: '0 0 0 2px rgba(63, 81, 181, 0.2)',
    },
  },
};

export const cardStyles = {
  standard: {
    backgroundColor: theme.colors.background.paper,
    borderRadius: theme.borderRadius.large,
    boxShadow: theme.shadows.medium,
    padding: '24px',
    margin: '16px 0',
  },
};

export const textStyles = {
  heading1: {
    fontSize: '32px',
    fontWeight: theme.typography.fontWeightBold,
    color: theme.colors.text.primary,
    marginBottom: '16px',
  },
  heading2: {
    fontSize: '24px',
    fontWeight: theme.typography.fontWeightBold,
    color: theme.colors.text.primary,
    marginBottom: '12px',
  },
  heading3: {
    fontSize: '20px',
    fontWeight: theme.typography.fontWeightMedium,
    color: theme.colors.text.primary,
    marginBottom: '8px',
  },
  paragraph: {
    fontSize: '16px',
    fontWeight: theme.typography.fontWeightRegular,
    color: theme.colors.text.secondary,
    lineHeight: 1.5,
    marginBottom: '16px',
  },
};

export const layoutStyles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 16px',
  },
  flexRow: {
    display: 'flex',
    flexDirection: 'row',
  },
  flexColumn: {
    display: 'flex',
    flexDirection: 'column',
  },
  flexCenter: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  flexBetween: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  flexAround: {
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(12, 1fr)',
    gap: '16px',
  },
};
