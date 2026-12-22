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
		"content": `<style>.a-d39tb0a {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M7 8L3.894 6.447a.415.415 0 0 1 .055-.763l7.102-2.368a.5.5 0 0 1 .633.633l-2.368 7.102a.415.415 0 0 1-.763.055Z");
}

.ft5dv1b6b {
  fill: none;
}

.zp1idm02z {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m7 8l1.553 3.106c.165.33.647.295.763-.055l2.368-7.102a.5.5 0 0 0-.633-.633L3.95 5.684a.414.414 0 0 0-.055.763zm0 0l1-1m4 10a5 5 0 1 0 10 0a5 5 0 0 0-10 0m5-2v2h2");
}
</style><g class="ft5dv1b6b"><path class="a-d39tb0a"/><path class="zp1idm02z"/></g>`,
		"fallback": "coolicons:paper-plane-clock-corner-duotone-round",
	});
}

export default Component;
