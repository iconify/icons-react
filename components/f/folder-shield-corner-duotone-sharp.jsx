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
		"content": `<style>.f7xun3bih {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m10 4l2 2h9v5.451h-.983l-.676-.225l-.015-.006a4 4 0 0 0-3.545.446l-.006.004c-.244.164-.512.33-.816.33c-.532 0-1.058.11-1.546.321A4 4 0 0 0 11 16v1a7.6 7.6 0 0 0 .242 2.023V20H3V4Zm11 12v1c-.002 1.994-1.259 3.253-3 4c-1.741-.747-2.998-2.006-3-4v-1c1.078 0 2.112-.409 3-1c.888.591 1.922 1 3 1");
}

.ft5dv1b6b {
  fill: none;
}

.ilzdrfbja {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.242 20H3V4h7l2 2h9v5.451M18 15q1.5 1 3 1v1c0 2-1.25 3.25-3 4c-1.75-.75-3-2-3-4v-1q1.5 0 3-1");
}
</style><g class="ft5dv1b6b"><path class="f7xun3bih"/><path class="ilzdrfbja"/></g>`,
		"fallback": "coolicons:folder-shield-corner-duotone-sharp",
	});
}

export default Component;
