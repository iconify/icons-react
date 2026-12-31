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
		"content": `<style>.ajgmb9h3q {
  stroke-opacity: 0.4;
  d: path("M7 15H3V9h18v6h-4");
}

.cabh7o-yx {
  d: path("M12 3v18M7 9V4l5 5l5-5v5M7 21v-7l5-5l5 5v7M7 21l5-5l5 5");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="ajgmb9h3q"/><path class="cabh7o-yx"/></g>`,
		"fallback": "coolicons:perplexity-duocolor-sharp",
	});
}

export default Component;
