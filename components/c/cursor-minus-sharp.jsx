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
		"content": `<style>.qm__m_b2r {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M7.8628 21L2 3L20 9.1543L12.2258 12.919L7.8628 21ZM15 18L23 18");
}
</style><path class="qm__m_b2r"/>`,
		"fallback": "keyline-icons:cursor-minus-sharp",
	});
}

export default Component;
