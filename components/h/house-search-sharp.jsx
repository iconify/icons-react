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
		"content": `<style>.x7lwvhb8y {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M1.6141 11.0785L12 2.9963L22.3859 11.0785M4 9.2218L4 21L20 21L20 9.2218M14 13.5C14 14.8807 12.8807 16 11.5 16C10.1193 16 9 14.8807 9 13.5C9 12.1193 10.1193 11 11.5 11C12.8807 11 14 12.1193 14 13.5ZM13.2678 15.2678L15.2929 17.2929");
}
</style><path class="x7lwvhb8y"/>`,
		"fallback": "keyline-icons:house-search-sharp",
	});
}

export default Component;
