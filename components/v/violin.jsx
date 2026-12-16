import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tw63fvbkj.css';
import '../../css/z/z6fv01byo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="tw63fvbkj"/><path class="wm-a z6fv01byo"/></g>`,
		"fallback": "withicons:violin",
	});
}

export default Component;
