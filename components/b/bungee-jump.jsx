import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rqq77ccwj.css';
import '../../css/m/mdv4jjoyr.css';
import '../../css/e/e9xcg5b1n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="rqq77ccwj"/><path class="mdv4jjoyr"/><line x1="4" x2="20" y1="3" y2="3"/><path class="e9xcg5b1n"/></g>`,
		"fallback": "nodo:bungee-jump",
	});
}

export default Component;
