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
		"content": `<style>.q4fy-_pze {
  fill: currentColor;
  d: path("m13.707 2.293l6 6A1 1 0 0 1 20 9v1.077a1 1 0 0 1-1.166.986a5.01 5.01 0 0 0-5.283 2.642a5 5 0 0 0-.553 2.019a1 1 0 0 1-.165.495a5.02 5.02 0 0 0-.553 4.448A1 1 0 0 1 11.337 22H9a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293M13 4v2a2 2 0 0 0 2 2h2Zm6 18h-2a3 3 0 0 1-2-5.236V16a3 3 0 1 1 6 0v.764A3 3 0 0 1 19 22m0-6a1 1 0 0 0-2 0Zm-2 4h2a1 1 0 0 0 0-2h-2a1 1 0 0 0 0 2");
}
</style><path class="q4fy-_pze"/>`,
		"fallback": "coolicons:file-lock-corner-fill-round",
	});
}

export default Component;
