import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h9c2xev1z.css';
import '../../css/x/x843c9xne.css';
import '../../css/w/w_utbpmqs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="h9c2xev1z wm-k"/><path class="wm-a x843c9xne"/><path class="w_utbpmqs wm-deco"/></g>`,
		"fallback": "withicons:gallery-horizontal-solid",
	});
}

export default Component;
