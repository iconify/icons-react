import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pfashkbfz.css';
import '../../css/m/m9c3g74ye.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="pfashkbfz"/><path class="m9c3g74ye"/></g>`,
		"fallback": "iconaut:sketch-app",
	});
}

export default Component;
