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

.v1k9grbiz {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19.936 11.494A4.006 4.006 0 0 0 14 15v5.719A8.95 8.95 0 0 1 8 20l-5 1l1-5A8.946 8.946 0 0 1 14.87 3.529a8.94 8.94 0 0 1 6.056 7.902Z");
}

.x3tmcpb_r {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13.859 20.749A8.95 8.95 0 0 1 8 20l-5 1l1-5a8.944 8.944 0 1 1 16.926-4.569M18 15v3m0 3h.01");
}
</style><g class="ft5dv1b6b"><path class="v1k9grbiz"/><path class="x3tmcpb_r"/></g>`,
		"fallback": "coolicons:chat-circle-warning-corner-duotone-sharp",
	});
}

export default Component;
