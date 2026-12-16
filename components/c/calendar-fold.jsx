import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l9tv2muxb.css';
import '../../css/r/rdx3t-trn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="l9tv2muxb"/><path class="rdx3t-trn wm-a"/></g>`,
		"fallback": "withicons:calendar-fold",
	});
}

export default Component;
