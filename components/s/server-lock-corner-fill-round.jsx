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
		"content": `<style>.ydec9r-ko {
  fill: currentColor;
  d: path("M18.143 11H6a4 4 0 0 1 0-8h12a4 4 0 0 1 3.903 3.125a4 4 0 0 1-3.71 4.874zM7 8a1 1 0 1 0 0-2a1 1 0 0 0 0 2m4.077 13H6a4 4 0 0 1 0-8h6.337a1 1 0 0 1 .942 1.336a5 5 0 0 0-.281 1.39a1 1 0 0 1-.164.492a5.03 5.03 0 0 0-.771 3.617a.998.998 0 0 1-.986 1.165M19 22h-2a3 3 0 0 1-2-5.236V16a3 3 0 1 1 6 0v.764A3 3 0 0 1 19 22m0-6a1 1 0 0 0-2 0ZM8 17a1 1 0 1 0-2 0a1 1 0 0 0 2 0m9 3h2a1 1 0 0 0 0-2h-2a1 1 0 0 0 0 2");
}
</style><path class="ydec9r-ko"/>`,
		"fallback": "coolicons:server-lock-corner-fill-round",
	});
}

export default Component;
