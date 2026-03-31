
/* eslint-disable react/jsx-no-useless-fragment */
import type { Meta, StoryObj } from '@storybook/react';

import NtCustomDxServiceWidget from './index';

import configProps from './mock';

const meta: Meta<typeof NtCustomDxServiceWidget> = {
  title: 'NtCustomDxServiceWidget',
  component: NtCustomDxServiceWidget,
  excludeStories: /.*Data$/
};

export default meta;
type Story = StoryObj<typeof NtCustomDxServiceWidget>;

if (!window.PCore) {
  window.PCore = {} as any;
}

export const BaseNtCustomDxServiceWidget: Story = (args: any) => {
  const props = {
    ...configProps,
    getPConnect: () => {
      return {
        getValue: (value: any) => {
          return value;
        },
        getContextName: () => {
          return 'app/primary_1';
        },
        getLocalizedValue: (value: any) => {
          return value;
        },
        getActionsApi: () => {
          return {
            updateFieldValue: () => {
              /* nothing */
            },
            triggerFieldChange: () => {
              /* nothing */
            }
          };
        },
        ignoreSuggestion: () => {
          /* nothing */
        },
        acceptSuggestion: () => {
          /* nothing */
        },
        setInheritedProps: () => {
          /* nothing */
        },
        resolveConfigProps: () => {
          /* nothing */
        }
      };
    }
  };

  return (
      <>
        <NtCustomDxServiceWidget {...props} {...args} />
      </>
    );
};

BaseNtCustomDxServiceWidget.args = {
  header: configProps.header,
  datasource: configProps.datasource,
  jurisdictionDatasource: configProps.jurisdictionDatasource,
  addonDatasource: configProps.addonDatasource
};
