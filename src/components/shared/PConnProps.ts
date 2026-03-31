import type { PConnect } from '@pega/pcore-pconnect-typedefs';

export interface PConnProps {
  getPConnect?: () => PConnect;
}

export interface PConnFieldProps extends PConnProps {
  label?: string;
  required?: boolean;
  disabled?: boolean;
  value?: unknown;
  validatemessage?: string;
  status?: string;
  readOnly?: boolean;
  testId?: string;
  helperText?: string;
  hideLabel?: boolean;
  placeholder?: string;
  displayMode?: string;
}
