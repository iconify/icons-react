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
		"content": `<style>.rrmkmrb1x {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5.0718 14C4.3697 12.7838 4 11.4043 4 10C4 8.3017 4.5292 6.7269 5.4317 5.4317M8.4739 2.817C9.5376 2.2938 10.7345 2 12 2C16.4183 2 20 5.5817 20 10C20 11.2244 19.719 12.4299 19.1816 13.5248M9 18L12 18M11 22L13 22M2 2L22 22");
}
</style><path class="rrmkmrb1x"/>`,
		"fallback": "keyline-icons:lightbulb-off-fill",
	});
}

export default Component;
