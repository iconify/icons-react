import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/e/ebmw61bat.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><path class="ebmw61bat"/><line x1="6.75" x2="17.25" y1="11.25" y2="11.25"/><line x1="6.75" x2="17.25" y1="14.5" y2="14.5"/></g>`,
		"fallback": "nodo:coin-won",
	});
}

export default Component;
