import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.mx_2vvb-u {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M4 15.6V14a8 8 0 0 1 16 0v1.6l1 1.4v3a21.25 21.25 0 0 0-18 0v-3Z");
}

.vsg3ie4mn {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4 15v-1a8 8 0 1 1 16 0v1M12 4v2m-8 9a17 17 0 0 1 17 .58V20c-2.82-1.32-5.89-2-9-2s-6.18.68-9 2v-4.42c.33-.21.66-.4 1-.58");
}
</style><g class="ft5dv1b6b"><path class="mx_2vvb-u"/><path class="vsg3ie4mn"/></g>`,
		"fallback": "coolicons:cap-duotone-sharp",
	});
}

export default Component;
