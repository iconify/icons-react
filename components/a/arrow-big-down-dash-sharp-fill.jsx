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
		"content": `<style>.wv6wgdchs {
  fill: currentColor;
  d: path("M16 5C16.5522 5.00002 17 5.44772 17 6L17 13L20 13C20.4044 13 20.769 13.2436 20.9238 13.6172C21.0786 13.9909 20.993 14.421 20.707 14.707L12.707 22.707C12.3165 23.0975 11.6835 23.0975 11.2929 22.707L3.29294 14.707C3.00694 14.421 2.92136 13.9909 3.07614 13.6172C3.23096 13.2436 3.59556 13 3.99997 13L6.99997 13L6.99997 6C6.99997 5.44772 7.44769 5 7.99997 5L16 5ZM17 3L6.99997 3L6.99997 1L17 1L17 3Z");
}
</style><path class="wv6wgdchs"/>`,
		"fallback": "keyline-icons:arrow-big-down-dash-sharp-fill",
	});
}

export default Component;
