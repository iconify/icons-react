import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.i2a7e2b8h {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M33.255 22.532q-1.34 5-18 5.5c8.5.063 16.66-.5 15.32 4.5m4.68-10c-.795 2.5-1.59 5 3.624 5.5c-5.214-.5-5.758 2-6.553 4.5");
}

.wtkbxpbqd {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M42.255 32.532h-9.929m-1.75 0H5.803c-1-3.5.452-6 4.702-7c-.894-3.335 2.25-6.5 6.25-4c2-7.5 13.5-9 16.5 1m2 0c6 0 8 6 7 10");
}
</style><path class="wtkbxpbqd"/><path class="i2a7e2b8h"/>`,
		"fallback": "arcticons:cloudflare-alt",
	});
}

export default Component;
