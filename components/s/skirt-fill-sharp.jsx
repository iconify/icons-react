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
		"content": `<style>.rzp1fkb4k {
  fill: currentColor;
  d: path("M6 7V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v3Zm-.387 2h3.3l-1 12H3a1.002 1.002 0 0 1-.949-1.316Zm8.467 12H9.92l1-12h2.16Zm1.84-2l-.833-10h3.3l3.562 10.684A1.002 1.002 0 0 1 21 21h-4.913Z");
}
</style><path class="rzp1fkb4k"/>`,
		"fallback": "coolicons:skirt-fill-sharp",
	});
}

export default Component;
