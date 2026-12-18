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
		"content": `<style>.uaiex1bwu {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M8.2 22L4 22L4 2L14 2L20 8L14 8L14 2M19.4142 16.6329L15.1715 20.8755L11.2189 21.9998L12.3431 18.0471L16.5858 13.8044C16.9609 13.4294 17.4696 13.2186 18 13.2186C19.1046 13.2186 20 14.1141 20 15.2186C20 15.7491 19.7893 16.2578 19.4142 16.6329Z");
}
</style><path class="uaiex1bwu"/>`,
		"fallback": "keyline-icons:file-pen-sharp",
	});
}

export default Component;
