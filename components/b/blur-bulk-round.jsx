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
		"content": `<style>.coqj2o5hd {
  d: path("M6.118 6.916a1.501 1.501 0 0 1 2.764 1.168a1.501 1.501 0 0 1-2.764-1.168m4.5 0a1.501 1.501 0 0 1 2.764 1.168a1.501 1.501 0 0 1-2.764-1.168m4.5 0a1.501 1.501 0 0 1 2.764 1.168a1.501 1.501 0 0 1-2.764-1.168m-4.96 4.305a2 2 0 1 1 3.684 1.558a2 2 0 0 1-3.684-1.558m-4.04.195a1.501 1.501 0 0 1 2.764 1.168a1.501 1.501 0 0 1-2.764-1.168m9 0a1.501 1.501 0 0 1 2.764 1.168a1.501 1.501 0 0 1-2.764-1.168m-9 4.5a1.501 1.501 0 0 1 2.764 1.168a1.501 1.501 0 0 1-2.764-1.168m4.5 0a1.501 1.501 0 0 1 2.764 1.168a1.501 1.501 0 0 1-2.764-1.168m4.5 0a1.501 1.501 0 0 1 2.764 1.168a1.501 1.501 0 0 1-2.764-1.168");
}

.cuyn6tgcc {
  fill: currentColor;
}

.ddsnebbcf {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7.51 2a1 1 0 0 1 0 2H7.5a1 1 0 0 1 0-2Zm4.5 0a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2Zm4.5 0a1 1 0 0 1 0 2h-.01a1 1 0 0 1 0-2ZM3.01 6.5a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Zm17.98 2a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2ZM3.01 11a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Zm17.98 2a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2ZM3.01 15.5a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Zm17.98 2a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2ZM7.51 20a1 1 0 0 1 0 2H7.5a1 1 0 0 1 0-2Zm4.5 0a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2Zm4.5 0a1 1 0 0 1 0 2h-.01a1 1 0 0 1 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="ddsnebbcf"/><path class="coqj2o5hd"/></g>`,
		"fallback": "coolicons:blur-bulk-round",
	});
}

export default Component;
