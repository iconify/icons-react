import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/x/x5o89xa3i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><path class="x5o89xa3i"/><line x1="7.75" x2="16.25" y1="10.25" y2="10.25"/><line x1="7.75" x2="16.25" y1="13.75" y2="13.75"/></g>`,
		"fallback": "nodo:coin-hryvnia",
	});
}

export default Component;
