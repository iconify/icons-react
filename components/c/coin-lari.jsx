import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/k/kwll3pu1e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><path class="kwll3pu1e"/><line x1="10.25" x2="10.25" y1="6" y2="9.5"/><line x1="13.75" x2="13.75" y1="6" y2="9.5"/></g>`,
		"fallback": "nodo:coin-lari",
	});
}

export default Component;
