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
		"content": `<style>.t5u3hyb4t {
  fill: currentColor;
  d: path("m18.641 8.51l2.51.359A1.499 1.499 0 0 1 22 11.414l-3.929 3.929l.751 4.506a1.509 1.509 0 0 1-2.164 1.598L12 19.118l-4.658 2.329a1.508 1.508 0 0 1-2.164-1.598l.751-4.506L2 11.414a1.499 1.499 0 0 1 .849-2.545l5.491-.785l2.318-4.637a1.5 1.5 0 0 1 2.684 0l2.318 4.637ZM14.5 12h-5a1 1 0 0 0 0 2h5a1 1 0 0 0 0-2");
}
</style><path class="t5u3hyb4t"/>`,
		"fallback": "coolicons:star-minus-fill-round",
	});
}

export default Component;
