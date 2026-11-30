import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hovvzp7do.css';
import '../../css/i/ihm7d4bqr.css';
import '../../css/n/nki1bhbdg.css';
import '../../css/y/yaln4cclp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="hovvzp7do"/><path class="ihm7d4bqr"/><path class="nki1bhbdg"/><path class="yaln4cclp"/></g>`,
		"fallback": "kineticons:bomb-filled",
	});
}

export default Component;
