import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vzj1lf6py.css';
import '../../css/l/l-ako8f0i.css';
import '../../css/y/y-gjl_brr.css';
import '../../css/v/v8xoy44wr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vzj1lf6py wm-k"/><path class="l-ako8f0i wm-a"/><path class="wm-a y-gjl_brr"/><path class="v8xoy44wr wm-k"/></g>`,
		"fallback": "withicons:chili",
	});
}

export default Component;
