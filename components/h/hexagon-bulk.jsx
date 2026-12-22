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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.u041qtbxr {
  d: path("M21 15.764a3 3 0 0 1-1.658 2.683l-6 3a3 3 0 0 1-2.684 0l-6-3A3 3 0 0 1 3 15.764V8.236a3 3 0 0 1 1.658-2.683l6-3a3 3 0 0 1 2.684 0l6 3A3 3 0 0 1 21 8.236Zm-2.553-8.422l-6-3a1 1 0 0 0-.894 0l-6 3A1 1 0 0 0 5 8.236v7.528c0 .379.214.725.553.894l6 3a1 1 0 0 0 .894 0l6-3a1 1 0 0 0 .553-.894V8.236a1 1 0 0 0-.553-.894");
}

.z7pcgrb_q {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M21 8.236v7.528a3 3 0 0 1-1.658 2.683l-6 3a3 3 0 0 1-2.684 0l-6-3A3 3 0 0 1 3 15.764V8.236a3 3 0 0 1 1.658-2.683l6-3a3 3 0 0 1 2.684 0l6 3A3 3 0 0 1 21 8.236");
}
</style><g class="cuyn6tgcc"><path class="z7pcgrb_q"/><path class="u041qtbxr"/></g>`,
		"fallback": "coolicons:hexagon-bulk",
	});
}

export default Component;
