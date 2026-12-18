import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/d/dm6zwvb5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><path class="dm6zwvb5n"/><line x1="8" x2="13" y1="11.5" y2="10"/><line x1="8" x2="13" y1="15.25" y2="13.75"/></g>`,
		"fallback": "nodo:coin-lira",
	});
}

export default Component;
