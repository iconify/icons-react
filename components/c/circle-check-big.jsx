import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hjkp8vjuf.css';
import '../../css/u/uragy736b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="hjkp8vjuf"/><path class="uragy736b"/></g>`,
		"fallback": "kineticons:circle-check-big",
	});
}

export default Component;
