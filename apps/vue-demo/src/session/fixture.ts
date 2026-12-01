import type { AgentToRendererMessage } from '@a2ui/web_core/v1_0';

export const DEMO_SURFACE_ID = 'order_summary';

interface OrderSummaryModel {
  orderId: string;
  summaryText: string;
  customerName: string;
  size: string[];
}

const initialModel: OrderSummaryModel = {
  orderId: 'ORD-4821',
  summaryText: '2 items ready for pickup',
  customerName: 'Ada',
  size: ['s'],
};

/** Valid v1.0 messages: createSurface, updateComponents, updateDataModel. */
export function createDemoMessages(catalogId: string): AgentToRendererMessage[] {
  return [
    {
      version: '1.0',
      createSurface: {
        surfaceId: DEMO_SURFACE_ID,
        catalogId,
      },
    },
    {
      version: '1.0',
      updateComponents: {
        surfaceId: DEMO_SURFACE_ID,
        components: [
          { id: 'root', component: 'Card', child: 'col' },
          {
            id: 'col',
            component: 'Column',
            children: ['headline', 'name_label', 'name_echo', 'name_field', 'size', 'confirm_btn'],
          },
          { id: 'headline', component: 'Text', text: { '@path': '/summaryText' } },
          { id: 'name_label', component: 'Text', text: 'Customer', variant: 'caption' },
          {
            id: 'name_echo',
            component: 'Text',
            text: { '@path': '/customerName' },
            variant: 'caption',
          },
          {
            id: 'name_field',
            component: 'TextField',
            label: 'Name',
            value: { '@path': '/customerName' },
          },
          {
            id: 'size',
            component: 'ChoicePicker',
            label: 'Size',
            variant: 'mutuallyExclusive',
            displayStyle: 'checkbox',
            options: [
              { label: 'Small', value: 's' },
              { label: 'Large', value: 'l' },
            ],
            value: { '@path': '/size' },
          },
          {
            id: 'confirm_btn',
            component: 'Button',
            child: 'confirm_label',
            variant: 'primary',
            action: {
              event: {
                name: 'confirm_order',
                context: {
                  orderId: { '@path': '/orderId' },
                  customerName: { '@path': '/customerName' },
                  size: { '@path': '/size' },
                },
              },
            },
          },
          { id: 'confirm_label', component: 'Text', text: 'Confirm order' },
        ],
      },
    },
    {
      version: '1.0',
      updateDataModel: {
        surfaceId: DEMO_SURFACE_ID,
        path: '/',
        value: initialModel,
      },
    },
  ];
}
