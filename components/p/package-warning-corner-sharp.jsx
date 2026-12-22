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
		"content": `<style>.ypz-bcc5u {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4 8v12h10m6-8.874V8M4 8l2-4h12l2 4M4 8h16m-2 7v3m0 3h.01");
}
</style><path class="ypz-bcc5u"/>`,
		"fallback": "coolicons:package-warning-corner-sharp",
	});
}

export default Component;
