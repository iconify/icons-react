import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/e/ep4uxos3v.css';
import '../../css/d/dpy_ulb3z.css';
import '../../css/c/cctw623xa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="ep4uxos3v wm-shadow"/><path class="dpy_ulb3z"/><path class="cctw623xa"/></g>`,
		"fallback": "withicons-retro:iron",
	});
}

export default Component;
