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

.v81cgobwo {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 12a9 9 0 1 0 18 0a9 9 0 0 0-18 0m11.293-2.707l-2 2a1 1 0 0 0 0 1.414l2 2c.63.63 1.707.184 1.707-.707v-4c0-.89-1.077-1.337-1.707-.707M8 9v6");
}
</style><g class="ft5dv1b6b"><path class="bhwog2b5s"/><path class="v81cgobwo"/></g>`,
		"fallback": "coolicons:circle-skip-back-duotone",
	});
}

export default Component;
