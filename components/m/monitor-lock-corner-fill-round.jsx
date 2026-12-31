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
		"content": `<style>.fos0macxw {
  fill: currentColor;
  d: path("M8 3h8a5 5 0 0 1 5 5v2.337a1 1 0 0 1-1.333.943a4.94 4.94 0 0 0-2.287-.248a4.95 4.95 0 0 0-2.157.8a4.95 4.95 0 0 0-1.569 1.683a5 5 0 0 0-.656 2.209a1 1 0 0 1-.161.489a5.3 5.3 0 0 0-.558 1.122a1 1 0 0 1-.942.665H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5m11 19h-2a3 3 0 0 1-2-5.236V16a3 3 0 1 1 6 0v.764A3 3 0 0 1 19 22m0-6a1 1 0 0 0-2 0Zm-2 4h2a1 1 0 0 0 0-2h-2a1 1 0 0 0 0 2m-8 1H6a1 1 0 0 1 0-2h3a1 1 0 0 1 0 2");
}
</style><path class="fos0macxw"/>`,
		"fallback": "coolicons:monitor-lock-corner-fill-round",
	});
}

export default Component;
