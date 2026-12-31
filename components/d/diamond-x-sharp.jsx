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
		"content": `<style>.um0-hhbke {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 2L22 12L12 22L2 12ZM9.2071 9.2071L14.7929 14.7929M14.7929 9.2071L9.2071 14.7929");
}
</style><path class="um0-hhbke"/>`,
		"fallback": "keyline-icons:diamond-x-sharp",
	});
}

export default Component;
