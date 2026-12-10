import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":20,"height":20};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.vn5dqpbze {
  fill: currentColor;
  d: path("M16.373 4.169A2.98 2.98 0 0 1 17 6v9a3 3 0 0 1-3 3H8c-.604 0-1.165-.18-1.636-.487zM14 3c.604 0 1.164.18 1.635.486L5.626 16.83A3 3 0 0 1 5 15V6a3 3 0 0 1 3-3zm-3-2c1.126 0 2.164.372 3 1H8a4 4 0 0 0-4 4v9.999A4.98 4.98 0 0 1 3 13V6a5 5 0 0 1 5-5z");
}
</style><path class="vn5dqpbze"/>`,
		"fallback": "fluent:rectangle-portrait-slash-multiple-20-filled",
	});
}

export default Component;
