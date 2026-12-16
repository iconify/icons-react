import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/p2wyskyny.css';
import '../../css/y/y00fqxbnk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="p2wyskyny"/><path class="wm-a y00fqxbnk"/></g>`,
		"fallback": "withicons:dolphin",
	});
}

export default Component;
