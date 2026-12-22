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
		"content": `<style>.xtnrn-mlx {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 3H3v18h10v-6m4-7h-1l-3 3V3h8v5z");
}
</style><path class="xtnrn-mlx"/>`,
		"fallback": "coolicons:mobile-chat-corner-top-right-sharp",
	});
}

export default Component;
