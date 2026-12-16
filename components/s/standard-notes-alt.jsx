import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.s4ts5gyna {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M38.36 6.138h-1.07a1.79 1.79 0 0 0-3.57 0H14.3a1.79 1.79 0 0 0-3.57 0H9.66a2.88 2.88 0 0 0-2.9 2.81v3.68h34.48v-3.62a2.87 2.87 0 0 0-2.86-2.87zm2.88 6.52H6.76v28a2.85 2.85 0 0 0 2.84 2.86h28.76a2.86 2.86 0 0 0 2.88-2.84zm-28.86 6.04h23.24m-23.12 6.25h18.82m-18.94 6.25h23.24m-23.12 6.25h18.82");
}
</style><path class="s4ts5gyna"/>`,
		"fallback": "arcticons:standard-notes-alt",
	});
}

export default Component;
