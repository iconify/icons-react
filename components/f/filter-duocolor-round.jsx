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
		"content": `<style>.a170ccbiv {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 4h7a1 1 0 0 1 1 1v.172a2 2 0 0 1-.586 1.414l-4.828 4.828A2 2 0 0 0 14 12.828v3.936a2 2 0 0 1-1.106 1.789l-1.105.553A1.236 1.236 0 0 1 10 18v-5.172a2 2 0 0 0-.586-1.414L4.586 6.586A2 2 0 0 1 4 5.172V5a1 1 0 0 1 1-1z");
}
</style><path class="a170ccbiv"/>`,
		"fallback": "coolicons:filter-duocolor-round",
	});
}

export default Component;
