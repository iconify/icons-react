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
		"content": `<style>.m1zeh59ne {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4 7L4 2L10.5 2M20 8L14 2L14 8ZM11 22L4 22L4 17M4 14.5L4 9.5M13.7071 15.7071L20.2929 22.2929M20.2929 15.7071L13.7071 22.2929");
}
</style><path class="m1zeh59ne"/>`,
		"fallback": "keyline-icons:file-dashed-x-sharp-fill",
	});
}

export default Component;
