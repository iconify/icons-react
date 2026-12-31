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

.o-ft0kdtv {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 12a9 9 0 1 0 18 0a9 9 0 0 0-18 0m6 0a3 3 0 1 0 6 0a3 3 0 0 0-6 0m3.435-6.454l.8 1.025m3.052 1.82l1.256.336m.704 3.534l-.61 1.148m-2.195 4.068l-1.25-.358m-4.08.262l-1.295.113m-2.677-2.83l.444-1.222m.555-4.156l-.226-1.28");
}

.vybfndwvb {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 12a9 9 0 0 1 9-9a9 9 0 0 1 9 9a9 9 0 0 1-9 9a9 9 0 0 1-9-9m6.677-1.9a3.004 3.004 0 0 0-.001 3.799q-.012-.005-.023.003c-.03.026.114.163.141.191c.378.404.862.694 1.396.838A3.036 3.036 0 0 0 15.041 12c0-.949-.441-1.844-1.196-2.42a3.05 3.05 0 0 0-2.655-.511a3 3 0 0 0-1.539 1.001c-.015.017.007.041.026.03");
}
</style><g class="ft5dv1b6b"><path class="vybfndwvb"/><path class="o-ft0kdtv"/></g>`,
		"fallback": "coolicons:donut-duotone-round",
	});
}

export default Component;
