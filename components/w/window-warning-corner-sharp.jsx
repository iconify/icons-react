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
		"content": `<style>.us9ckzk2o {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14 20H3V4h18v7.535M3 8h18m-3 7v3m0 3h.01");
}
</style><path class="us9ckzk2o"/>`,
		"fallback": "coolicons:window-warning-corner-sharp",
	});
}

export default Component;
