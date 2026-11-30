import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/v7cxl3zwh.css';
import '../../css/e/ehw9fwbut.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="v7cxl3zwh"/><path class="ehw9fwbut"/></g>`,
		"fallback": "kineticons:scroll-blank",
	});
}

export default Component;
