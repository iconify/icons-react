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
		"content": `<style>.bm775128x {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M23 12C23 17.937 17.937 23 12 23C6.063 23 1 17.937 1 12C1 6.063 6.063 1 12 1C17.937 1 23 6.063 23 12ZM7.5 11.5L7.5 16.5C7.5 17.0523 7.9477 17.5 8.5 17.5L15.5 17.5C16.0523 17.5 16.5 17.0523 16.5 16.5L16.5 11.5C16.5 10.9477 16.0523 10.5 15.5 10.5L15 10.5L15 9.5C15 7.8431 13.6569 6.5 12 6.5C10.3431 6.5 9 7.8431 9 9.5L9 10.5L8.5 10.5C7.9477 10.5 7.5 10.9477 7.5 11.5ZM11 10.5L11 9.5C11 8.9477 11.4477 8.5 12 8.5C12.5523 8.5 13 8.9477 13 9.5L13 10.5Z");
}
</style><path clip-rule="evenodd" class="bm775128x"/>`,
		"fallback": "keyline-icons:circle-lock-sharp-fill",
	});
}

export default Component;
