import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/h/hp61qzk9y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><path class="hp61qzk9y"/><line x1="10.75" x2="14.5" y1="10.75" y2="10.75"/><line x1="8.5" x2="13" y1="14.25" y2="14.25"/></g>`,
		"fallback": "nodo:coin-franc",
	});
}

export default Component;
