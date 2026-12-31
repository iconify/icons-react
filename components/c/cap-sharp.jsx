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
		"content": `<style>.b6elorbfa {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4 15v-1a8 8 0 1 1 16 0v1M12 4v2m-8 9a17 17 0 0 1 17 .58V20c-2.82-1.32-5.89-2-9-2s-6.18.68-9 2v-4.42c.33-.21.66-.4 1-.58");
}
</style><path class="b6elorbfa"/>`,
		"fallback": "coolicons:cap-sharp",
	});
}

export default Component;
