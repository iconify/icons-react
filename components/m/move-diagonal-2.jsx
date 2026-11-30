import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rhoxld16y.css';
import '../../css/c/ct1bxcbac.css';
import '../../css/e/edg0x3nuq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="rhoxld16y"/><path class="ct1bxcbac"/><path class="edg0x3nuq"/></g>`,
		"fallback": "kineticons:move-diagonal-2",
	});
}

export default Component;
