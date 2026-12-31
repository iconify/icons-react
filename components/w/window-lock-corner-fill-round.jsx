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
		"content": `<style>.vbobmhb2f {
  fill: currentColor;
  d: path("M21.901 7H2.099A5.01 5.01 0 0 1 7 3h10a5.01 5.01 0 0 1 4.901 4M2 9h20v1.797a1 1 0 0 1-1.5.866a4.9 4.9 0 0 0-2.432-.668a5 5 0 0 0-4.295 2.325a4.94 4.94 0 0 0-.775 2.404a1 1 0 0 1-.164.494a5.03 5.03 0 0 0-.771 3.617a.998.998 0 0 1-.986 1.165H7a5 5 0 0 1-5-5Zm17 13h-2a3 3 0 0 1-2-5.236V16a3 3 0 1 1 6 0v.764A3 3 0 0 1 19 22m0-6a1 1 0 0 0-2 0Zm-2 4h2a1 1 0 0 0 0-2h-2a1 1 0 0 0 0 2");
}
</style><path class="vbobmhb2f"/>`,
		"fallback": "coolicons:window-lock-corner-fill-round",
	});
}

export default Component;
