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

.gzrc47bkq {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M21 12q0 0 0 0a9 9 0 0 0-9-9a9 9 0 0 0-9 9a9 9 0 0 0 8.471 8.985M12 3c-2.21 0-4 4.03-4 9c0 4.567 1.511 8.34 3.471 8.922M12 3c2.21 0 4 4.03 4 9c0 .364 0 .722-.028 1.075M3 12h18m-6 6l2 2l4-4");
}

.w512okblb {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19.668 12.223L13.8 14.179a4.006 4.006 0 0 0-1.632 6.653l.162.168a9.01 9.01 0 0 1-8.547-5.328A9 9 0 1 1 21 12a4 4 0 0 0-1.332.223");
}
</style><g class="ft5dv1b6b"><path class="w512okblb"/><path class="gzrc47bkq"/></g>`,
		"fallback": "coolicons:globe-check-corner-duotone-round",
	});
}

export default Component;
