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
		"content": `<style>.bhwog2b5s {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 21a9 9 0 0 1-9-9a9 9 0 0 1 9-9a9 9 0 0 1 9 9a9 9 0 0 1-9 9");
}

.ft5dv1b6b {
  fill: none;
}

.wi51hnb2y {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 12a9 9 0 1 0 18 0a9 9 0 0 0-18 0m10.252-2.332l-1 1.5a1.5 1.5 0 0 0 0 1.664l1 1.5c.823 1.235 2.748.652 2.748-.832v-3c0-1.484-1.925-2.067-2.748-.832M8 9v6");
}
</style><g class="ft5dv1b6b"><path class="bhwog2b5s"/><path class="wi51hnb2y"/></g>`,
		"fallback": "coolicons:circle-skip-back-duotone-round",
	});
}

export default Component;
