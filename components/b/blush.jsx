import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/q/q_4p8nbav.css';
import '../../css/t/tbdoahunr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><path class="q_4p8nbav"/><line x1="5.5" x2="7" y1="13.25" y2="13.25"/><line x1="17" x2="18.5" y1="13.25" y2="13.25"/><path class="tbdoahunr"/></g>`,
		"fallback": "nodo:blush",
	});
}

export default Component;
