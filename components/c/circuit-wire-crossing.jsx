import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cuknax9ny.css';
import '../../css/e/e1qs_6z5x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="cuknax9ny"/><path class="e1qs_6z5x"/></g>`,
		"fallback": "iconaut:circuit-wire-crossing",
	});
}

export default Component;
