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
		"content": `<style>.u7iryun_f {
  fill: currentColor;
  d: path("m20.586 4l-6 6H9.414l-6-6ZM9 12h5.343l.829-.828a4 4 0 0 1 2.191-1.121L22 5.414v5.922a1.002 1.002 0 0 1-1.707.707l-.168-.168a3.006 3.006 0 0 0-4.25 0l-4 4A3 3 0 0 0 11 18v1a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5.414l6.293 6.293A1 1 0 0 0 9 12m4 9v-3c0-.265.105-.52.293-.707l4-4a1 1 0 0 1 1.414 0l3 3a1 1 0 0 1 0 1.414l-4 4A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1");
}
</style><path class="u7iryun_f"/>`,
		"fallback": "coolicons:mail-edit-corner-fill-sharp",
	});
}

export default Component;
