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
		"content": `<style>.z-vsimowq {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M22 12L22 3C22 2.4477 21.5523 2 21 2L13.8209 2C13.6069 2 13.3985 2.0687 13.2264 2.1959L2.4055 10.1959C2.1505 10.3845 2 10.6828 2 11L2 15C2 15.5523 2.4477 16 3 16C5.7614 16 8 18.2386 8 21C8 21.5523 8.4477 22 9 22L21 22C21.5523 22 22 21.5523 22 21ZM6.0347 10L14.1504 4L20 4L20 10ZM10.5 14L15.5 14L15.5 16L10.5 16Z");
}
</style><path clip-rule="evenodd" class="z-vsimowq"/>`,
		"fallback": "keyline-icons:car-door-rear-sharp-fill",
	});
}

export default Component;
