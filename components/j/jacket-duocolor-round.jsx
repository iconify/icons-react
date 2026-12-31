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
		"content": `<style>.gr8h75bhi {
  stroke-opacity: 0.4;
  d: path("m8 3l4 6l4-6Zm4 6v12");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.olyiyqbqp {
  d: path("M8 3L5.69 4.54a2 2 0 0 0-.852 1.272l-1.651 8.253a1 1 0 0 0 .738 1.166L7 16v3a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-3l3.075-.769a1 1 0 0 0 .738-1.166l-1.65-8.253a2 2 0 0 0-.852-1.272L16 3M7 13v3m10-3v3");
}
</style><g class="nrj6p8qat"><path class="gr8h75bhi"/><path class="olyiyqbqp"/></g>`,
		"fallback": "coolicons:jacket-duocolor-round",
	});
}

export default Component;
