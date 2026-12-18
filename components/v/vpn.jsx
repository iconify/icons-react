import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k6l9c_b_y.css';
import '../../css/d/d1coejbld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k6l9c_b_y"/><line x1="4.5" x2="19.5" y1="11" y2="11"/><path class="d1coejbld"/></g>`,
		"fallback": "nodo:vpn",
	});
}

export default Component;
