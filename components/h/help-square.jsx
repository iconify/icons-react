import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/r/rz30qn37a.css';
import '../../css/w/w3c_g5ymu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jgjjp7t-j"/><path class="rz30qn37a"/><circle class="w3c_g5ymu"/></g>`,
		"fallback": "nodo:help-square",
	});
}

export default Component;
