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
		"content": `<style>.cl_ez_bzv {
  fill: currentColor;
  d: path("M21 12v.55q0 .3-.025.65q-.05.775-.6 1.288t-1.325.562l-13.925.875q-.875.05-1.5-.537T3 13.925v-3.85q0-.875.625-1.462t1.5-.538l13.925.875q.775.05 1.325.575t.6 1.275q.025.35.025.65z");
}
</style><path class="cl_ez_bzv"/>`,
		"fallback": "material-symbols:beam-low-rounded",
	});
}

export default Component;
