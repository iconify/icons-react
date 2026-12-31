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

.sk_8iabgz {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14.631 3.393c-.814 1.69.373 3.66 2.248 3.728c.068 1.875 2.038 3.062 3.728 2.248C22.375 15.153 18.049 21 12 21a9 9 0 1 1 2.631-17.607M9 12a3 3 0 1 0 6 0a3 3 0 0 0-6 0m9.445.592l-1.072.9m-1.731 2.735l-.574 1.494m-3.95.51l-1.543-.927m-3.16-2l.385-1.347m-.198-3.602l-.167-1.591m3.474-2.87l1.279.569");
}

.zwr2vxnlu {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M14.631 3.393a2.6 2.6 0 0 0 2.248 3.728a2.6 2.6 0 0 0 3.728 2.248a9 9 0 1 1-5.976-5.976M9.677 10.1a3.004 3.004 0 0 0-.001 3.799q-.012-.005-.023.003c-.03.026.114.163.141.191c.378.404.862.694 1.396.838A3.036 3.036 0 0 0 15.041 12c0-.949-.441-1.844-1.196-2.42a3.05 3.05 0 0 0-2.655-.511a3 3 0 0 0-1.539 1.001c-.015.017.007.041.026.03");
}
</style><g class="ft5dv1b6b"><path class="zwr2vxnlu"/><path class="sk_8iabgz"/></g>`,
		"fallback": "coolicons:donut-bite-duotone-round",
	});
}

export default Component;
