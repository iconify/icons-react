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
		"content": `<style>.mvcprobwn {
  fill: currentColor;
  d: path("M16.366 7.952L19 10.586A1.416 1.416 0 0 1 18 13h-.586L21 16.586A1.416 1.416 0 0 1 20 19h-7v2a1 1 0 0 1-2 0v-2H4a1.416 1.416 0 0 1-1-2.414L6.586 13H6a1.416 1.416 0 0 1-1-2.414l2.634-2.634a1.35 1.35 0 0 1-.96-1.031a1.36 1.36 0 0 1 .482-1.327l3.595-2.875a2 2 0 0 1 2.498 0l3.595 2.875c.395.317.582.826.483 1.323c-.1.496-.474.896-.961 1.035");
}
</style><path class="mvcprobwn"/>`,
		"fallback": "coolicons:tree-pine-fill",
	});
}

export default Component;
