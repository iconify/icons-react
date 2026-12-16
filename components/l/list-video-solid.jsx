import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/c/c5v_p3mxr.css';
import '../../css/k/k1yg3n3gi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="c5v_p3mxr"/><path class="k1yg3n3gi wm-a"/></g>`,
		"fallback": "withicons:list-video-solid",
	});
}

export default Component;
