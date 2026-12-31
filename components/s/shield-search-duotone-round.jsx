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

.i6bdt7bgb {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 3q3.5 3 7 3a1 1 0 0 1 1 1v3c0 5.5-3.5 9-8 11c-4.5-2-8-5.5-8-11V7a1 1 0 0 1 1-1q3.5 0 7-3m-3 8.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 0 0-5 0m4.268 1.768L15 15");
}

.i9sjxfbnq {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 7v3c-.003 5.351-3.324 8.92-8 11c-4.676-2.08-7.997-5.649-8-11V7a1 1 0 0 1 1-1c2.658-.001 5.028-1.311 7-3c1.972 1.689 4.342 2.999 7 3a1 1 0 0 1 1 1m-8.5 7a2.5 2.5 0 1 0 0-5a2.5 2.5 0 0 0 0 5");
}
</style><g class="ft5dv1b6b"><path class="i9sjxfbnq"/><path class="i6bdt7bgb"/></g>`,
		"fallback": "coolicons:shield-search-duotone-round",
	});
}

export default Component;
