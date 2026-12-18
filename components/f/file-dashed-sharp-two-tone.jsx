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
		"content": `<style>.exzzyqyzm {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4 7L4 2L10.5 2M20 8L14 2L14 8ZM20 11.5L20 22L13.25 22M10.75 22L4 22L4 17M4 14.5L4 9.5");
}
</style><path class="exzzyqyzm"/>`,
		"fallback": "keyline-icons:file-dashed-sharp-two-tone",
	});
}

export default Component;
