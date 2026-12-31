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
		"content": `<style>.d6hiiibid {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M8 4h12l-2 10h-8zm1 10h10v7H9Zm5 4h.01M13 4V3h2v1M9 9H4V4h6");
}

.ft5dv1b6b {
  fill: none;
}

.zj6wve5iq {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M8 4h12l-2 10h1v7H9v-7h1Z");
}
</style><g class="ft5dv1b6b"><path class="zj6wve5iq"/><path class="d6hiiibid"/></g>`,
		"fallback": "coolicons:blender-duotone-sharp",
	});
}

export default Component;
