import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/e/el1o4-bzt.css';
import '../../css/f/f5j39zbgi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="el1o4-bzt wm-k"/><path class="f5j39zbgi wm-s"/></g>`,
		"fallback": "withicons:hospital-bed-gloss",
	});
}

export default Component;
