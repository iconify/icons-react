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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.gyocye-ef {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 4a1 1 0 0 1 1 1v.586a1 1 0 0 1-.293.707l-5.414 5.414a1 1 0 0 0-.293.707v4.968a1 1 0 0 1-.553.894l-2.553 1.277A.62.62 0 0 1 10 19v-6.586a1 1 0 0 0-.293-.707L4.293 6.293A1 1 0 0 1 4 5.586V5a1 1 0 0 1 1-1Z");
}

.tdg1rbbsl {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 4h7a1 1 0 0 1 1 1v.586a1 1 0 0 1-.293.707l-5.414 5.414a1 1 0 0 0-.293.707v4.968a1 1 0 0 1-.553.894l-2.553 1.277A.618.618 0 0 1 10 19v-6.586a1 1 0 0 0-.293-.707L4.293 6.293A1 1 0 0 1 4 5.586V5a1 1 0 0 1 1-1z");
}
</style><g class="ft5dv1b6b"><path class="gyocye-ef"/><path class="tdg1rbbsl"/></g>`,
		"fallback": "coolicons:filter-duotone",
	});
}

export default Component;
