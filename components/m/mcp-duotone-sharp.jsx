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
		"content": `<style>.xz6fubc-n {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m3.285 11.95l8.061-8.061a3 3 0 1 1 4.242 4.243l-6.222 6.222m6.222-6.222a3 3 0 1 1 4.243 4.242l-6.081 6.081a1 1 0 0 0 0 1.415l1.131 1.131m2.829-10.748l-6.223 6.222a3 3 0 1 1-4.242-4.242l6.222-6.223");
}
</style><path class="xz6fubc-n"/>`,
		"fallback": "coolicons:mcp-duotone-sharp",
	});
}

export default Component;
