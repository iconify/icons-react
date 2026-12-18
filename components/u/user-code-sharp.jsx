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
		"content": `<style>.ofdphbb4v {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 3C10.6569 3 12 4.3431 12 6C12 7.6569 10.6569 9 9 9C7.3432 9 6 7.6569 6 6C6 4.3431 7.3432 3 9 3ZM10 21L2 21L2 19C2 15.6863 4.6863 13 8 13L10 13M15.7929 14.2071L15.5 14.5L13 17L15.5 19.5L15.7929 19.7929M19.2071 14.2071L19.5 14.5L22 17L19.5 19.5L19.2071 19.7929");
}
</style><path class="ofdphbb4v"/>`,
		"fallback": "keyline-icons:user-code-sharp",
	});
}

export default Component;
