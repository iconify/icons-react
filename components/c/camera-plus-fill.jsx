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
		"content": `<style>.milt5925k {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M1 9C1 6.7909 2.7909 5 5 5L7 5L7.9 3.8C8.2777 3.2964 8.8705 3 9.5 3L14.5 3C15.1295 3 15.7223 3.2964 16.1 3.8L17 5L19 5C21.2091 5 23 6.7909 23 9L23 17C23 19.2091 21.2091 21 19 21L5 21C2.7909 21 1 19.2091 1 17L1 9ZM13 14L15 14C15.5523 14 16 13.5523 16 13C16 12.4477 15.5523 12 15 12L13 12L13 10C13 9.4477 12.5523 9 12 9C11.4477 9 11 9.4477 11 10L11 12L9 12C8.4477 12 8 12.4477 8 13C8 13.5523 8.4477 14 9 14L11 14L11 16C11 16.5523 11.4477 17 12 17C12.5523 17 13 16.5523 13 16L13 14Z");
}
</style><path clip-rule="evenodd" class="milt5925k"/>`,
		"fallback": "keyline-icons:camera-plus-fill",
	});
}

export default Component;
