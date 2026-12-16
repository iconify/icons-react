import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/t/tp-x0pb9l.css';
import '../../css/o/o3ce3_ioa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="tp-x0pb9l wm-k"/><path class="o3ce3_ioa wm-s"/></g>`,
		"fallback": "withicons:image-down-gloss",
	});
}

export default Component;
