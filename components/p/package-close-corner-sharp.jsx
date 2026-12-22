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
		"content": `<style>.m-bla3rbe {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4 8v12h8m8-8V8M4 8l2-4h12l2 4M4 8h16m-4 8l4 4m0-4l-4 4");
}
</style><path class="m-bla3rbe"/>`,
		"fallback": "coolicons:package-close-corner-sharp",
	});
}

export default Component;
