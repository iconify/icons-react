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
		"content": `<style>.k6xk_o9nv {
  fill: currentColor;
  d: path("M11 2h2c1.298 0 2.451.838 2.854 2.072A5.01 5.01 0 0 1 20 9v3a1 1 0 0 1-1 1h-2.991A2.985 2.985 0 0 0 13 16.009v3.995c-.002.251.029.504.09.747A1 1 0 0 1 12.121 22H9a5 5 0 0 1-5-5V9a5.006 5.006 0 0 1 4.146-4.928A3.005 3.005 0 0 1 11 2m2 2h-2a1 1 0 0 0-.001 2h2.002a.999.999 0 0 0 .865-1.5A1 1 0 0 0 13 4m3.707 11.293L18 16.586l1.293-1.293a.999.999 0 1 1 1.414 1.414L19.414 18l1.293 1.293a.999.999 0 1 1-1.414 1.414L18 19.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414L16.586 18l-1.293-1.293a.999.999 0 1 1 1.414-1.414");
}
</style><path class="k6xk_o9nv"/>`,
		"fallback": "coolicons:clipboard-close-corner-fill-round",
	});
}

export default Component;
