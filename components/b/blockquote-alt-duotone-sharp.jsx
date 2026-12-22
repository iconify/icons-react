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
		"content": `<style>.deoq14bla {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M15 7h6m-6 4h6M3 15h18M3 19h18M3 9h2v2H3V7a2 2 0 0 1 2-2m4 4h2v2H9V7a2 2 0 0 1 2-2");
}
</style><path class="deoq14bla"/>`,
		"fallback": "coolicons:blockquote-alt-duotone-sharp",
	});
}

export default Component;
