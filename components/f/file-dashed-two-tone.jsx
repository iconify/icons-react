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
		"content": `<style>.t_yv1sm1f {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4 6C4 3.7909 5.7909 2 8 2L9.5 2M14 2L20 8M14 2L14 5C14 6.6569 15.3431 8 17 8L20 8M20 12.5L20 18C20 20.2091 18.2091 22 16 22L14.25 22M9.75 22L8 22C5.7909 22 4 20.2091 4 18M4 13.5L4 10.5");
}
</style><path class="t_yv1sm1f"/>`,
		"fallback": "keyline-icons:file-dashed-two-tone",
	});
}

export default Component;
