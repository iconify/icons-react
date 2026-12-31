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
		"content": `<style>.ff9j0obvh {
  fill: currentColor;
  d: path("M14 7v5.672a1 1 0 0 1-.167.553a5 5 0 0 0-.835 2.501a1 1 0 0 1-.164.492a5 5 0 0 0-.759 1.891a5 5 0 0 0 .051 2.036c.096.413-.079.842-.436 1.07A4.9 4.9 0 0 1 9 22H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5m5 15h-2a3 3 0 0 1-2-5.236V16a3 3 0 1 1 6 0v.764A3 3 0 0 1 19 22m0-6a1 1 0 0 0-2 0Zm-2 4h2a1 1 0 0 0 0-2h-2a1 1 0 0 0 0 2");
}
</style><path class="ff9j0obvh"/>`,
		"fallback": "coolicons:mobile-lock-corner-fill-round",
	});
}

export default Component;
