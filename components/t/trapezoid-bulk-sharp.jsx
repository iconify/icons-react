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

.md3stbbur {
  d: path("M21.217 6.024A1 1 0 0 1 22 7v10a1 1 0 0 1-.783.976l-18 4A1 1 0 0 1 2 21V3a1.002 1.002 0 0 1 1.217-.976ZM4 4.247v15.506l16-3.555V7.802Z");
}

.rhrbdii0l {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m3.217 2.024l18 4A1 1 0 0 1 22 7v10a1 1 0 0 1-.783.976l-18 4A1 1 0 0 1 2 21V3a1.002 1.002 0 0 1 1.217-.976");
}
</style><g class="cuyn6tgcc"><path class="rhrbdii0l"/><path class="md3stbbur"/></g>`,
		"fallback": "coolicons:trapezoid-bulk-sharp",
	});
}

export default Component;
