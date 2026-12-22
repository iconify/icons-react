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

.g-h7dcpgc {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 20.887A8.9 8.9 0 0 1 8 20l-5 1l1-5a8.944 8.944 0 1 1 16.873-5.125M17 15h4v4m0-4l-6 6");
}

.papv4sunc {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M17 11a4 4 0 0 0-3.966 3.438a3.9 3.9 0 0 0 .183 1.883c.125.362.033.764-.237 1.035l-.812.812A4 4 0 0 0 11 20.888A9 9 0 0 1 8 20l-5 1l1-5a8.945 8.945 0 1 1 16.888-5Z");
}
</style><g class="ft5dv1b6b"><path class="papv4sunc"/><path class="g-h7dcpgc"/></g>`,
		"fallback": "coolicons:chat-circle-share-corner-duotone-round",
	});
}

export default Component;
