import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cohh7wp_m.css';
import '../../css/z/z22pa_abe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="cohh7wp_m"/><path class="z22pa_abe"/></g>`,
		"fallback": "iconaut:vue",
	});
}

export default Component;
