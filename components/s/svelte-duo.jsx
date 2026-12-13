import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/edqy6758u.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j1acxbluh.css';
import '../../css/h/hc5zpjbgl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="edqy6758u secondary"/><g class="dt0cm9dhy primary"><path class="j1acxbluh"/><path class="hc5zpjbgl"/></g>`,
		"fallback": "iconaut:svelte-duo",
	});
}

export default Component;
