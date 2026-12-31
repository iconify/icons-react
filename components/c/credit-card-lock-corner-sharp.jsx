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
		"content": `<style>.cvz9n3blm {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 19H3V5h18v4M3 9h18M7 15h4m4 2h6v4h-6Zm1 0v-1a2 2 0 1 1 4 0v1");
}
</style><path class="cvz9n3blm"/>`,
		"fallback": "coolicons:credit-card-lock-corner-sharp",
	});
}

export default Component;
