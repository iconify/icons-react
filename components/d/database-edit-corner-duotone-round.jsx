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
		"content": `<style>.cdwpeot9b {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 6c0-1.657 2.686-3 6-3s6 1.343 6 3s-2.686 3-6 3s-6-1.343-6-3m11 12l3.293-3.293a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414L17 21h-3Z");
}

.ft5dv1b6b {
  fill: none;
}

.u_eg34bsd {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 6c0 1.657 2.686 3 6 3s6-1.343 6-3s-2.686-3-6-3s-6 1.343-6 3m0 0v10c0 1.657 2.686 3 6 3q.472 0 .924-.035M15 10.535V6M3 11c0 1.657 2.686 3 6 3c.855 0 1.668-.089 2.404-.25M14 21v-3l3.293-3.293a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414L17 21z");
}
</style><g class="ft5dv1b6b"><path class="cdwpeot9b"/><path class="u_eg34bsd"/></g>`,
		"fallback": "coolicons:database-edit-corner-duotone-round",
	});
}

export default Component;
