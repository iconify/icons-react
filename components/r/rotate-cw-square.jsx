import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v-_-cbbkd.css';
import '../../css/v/ve122h8um.css';
import '../../css/m/mc56yh8hc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="v-_-cbbkd"/><path class="ve122h8um"/><path class="mc56yh8hc"/></g>`,
		"fallback": "nodo:rotate-cw-square",
	});
}

export default Component;
