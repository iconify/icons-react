import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/ln3uxrb9h.css';
import '../../css/c/cpelftd5q.css';
import '../../css/q/q71selbya.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ln3uxrb9h"/><path class="cpelftd5q"/><path class="q71selbya"/></g>`,
		"fallback": "iconaut:vector-line",
	});
}

export default Component;
