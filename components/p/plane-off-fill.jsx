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
		"content": `<style>.y6j8v0usg {
  fill: currentColor;
  d: path("m3.707 1.293l19 19a.999.999 0 1 1-1.414 1.414l-2.475-2.474a1.96 1.96 0 0 1-.511.874l-.737.738a2.003 2.003 0 0 1-3.079-.305l-2.768-4.153L10 17.535v2.051A2 2 0 0 1 9.414 21l-.207.207a1.578 1.578 0 0 1-2.431-.241l-1.497-2.245l-2.245-1.497a1.578 1.578 0 0 1-.241-2.431L3 14.586A2 2 0 0 1 4.414 14h2.051l1.148-1.723L3.46 9.509a2.003 2.003 0 0 1-.305-3.079l.738-.737c.241-.244.543-.42.874-.511L2.293 2.707a.999.999 0 1 1 1.414-1.414m12.414 9.586l-3.707-3.707l2.879-2.879c.77-.771 1.784-1.678 2.886-1.899c.99-.197 1.836.207 2.528.899c1.951 1.952.536 3.878-1 5.414l-2.879 2.879Z");
}
</style><path class="y6j8v0usg"/>`,
		"fallback": "coolicons:plane-off-fill",
	});
}

export default Component;
