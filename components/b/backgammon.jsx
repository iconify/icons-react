import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mrqc7nh_b.css';
import '../../css/u/u5_sxyb3h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="mrqc7nh_b"/><line x1="12" x2="12" y1="4" y2="20"/><path class="u5_sxyb3h"/></g>`,
		"fallback": "nodo:backgammon",
	});
}

export default Component;
