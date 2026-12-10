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
		"content": `<style>.ayozz456w {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 22L3 11.1588L3 2.9997C3 2.3892 3.5422 1.9212 4.1461 2.0105L9 2.7274L15 3.6137L20.1461 4.3739C20.6367 4.4463 21 4.8673 21 5.3631L21 7.6369C21 8.1327 20.6367 8.5537 20.1461 8.6261L15 9.3863L9 10.2726L3 11.1588M9 2.7274L9 10.2726M15 3.6137L15 9.3863");
}
</style><path class="ayozz456w"/>`,
		"fallback": "keyline-icons:windsock",
	});
}

export default Component;
