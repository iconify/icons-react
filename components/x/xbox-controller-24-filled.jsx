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
		"content": `<style>.zgnqi4b8l {
  fill: currentColor;
  d: path("M7.82 4.047a2.86 2.86 0 0 1 1.974.338l.557.325c.328.191.7.292 1.08.292h1.141c.379 0 .75-.101 1.078-.292l.558-.324a2.86 2.86 0 0 1 1.973-.338l1.384.264A2.86 2.86 0 0 1 19.57 5.81c1.595 3.111 2.791 5.636 3.236 7.777c.46 2.206.132 4.069-1.343 5.763c-.833.955-2.222.774-2.962-.06c-.69-.779-1.495-1.707-2.275-2.612a2.15 2.15 0 0 0-1.629-.75h-5.19a2.16 2.16 0 0 0-1.63.75c-.78.905-1.585 1.833-2.274 2.61c-.74.835-2.13 1.017-2.962.06c-1.475-1.693-1.802-3.556-1.344-5.762c.445-2.14 1.642-4.666 3.236-7.777a2.86 2.86 0 0 1 2.004-1.5zM12 8a1 1 0 1 0 0 2.002A1 1 0 0 0 12 8");
}
</style><path class="zgnqi4b8l"/>`,
		"fallback": "fluent:xbox-controller-24-filled",
	});
}

export default Component;
