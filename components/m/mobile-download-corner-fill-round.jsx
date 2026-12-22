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
		"content": `<style>.xieoo3qhm {
  fill: currentColor;
  d: path("M14 7v7.336c0 .265-.105.52-.293.707l-.832.832a3.01 3.01 0 0 0-.45 3.677a1 1 0 0 1-.215 1.282a5 5 0 0 1-1.502.866c-.547.2-1.125.301-1.708.3H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5m3.293 14.707l-3-3a1 1 0 0 1 1.414-1.414L17 18.586V15a1 1 0 0 1 2 0v3.586l1.293-1.293a.999.999 0 1 1 1.414 1.414l-3 3a1 1 0 0 1-1.414 0");
}
</style><path class="xieoo3qhm"/>`,
		"fallback": "coolicons:mobile-download-corner-fill-round",
	});
}

export default Component;
