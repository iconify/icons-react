import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e-3joab7g.css';
import '../../css/d/dv_f1sbdm.css';
import '../../css/q/q1plfr7-b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="e-3joab7g wm-k"/><path class="dv_f1sbdm wm-a"/><path class="q1plfr7-b wm-s"/></g>`,
		"fallback": "withicons:toaster",
	});
}

export default Component;
