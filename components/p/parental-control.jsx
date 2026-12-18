import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k6l9c_b_y.css';
import '../../css/d/d0hc2gvce.css';
import '../../css/o/oqab8fbhm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k6l9c_b_y"/><circle class="d0hc2gvce"/><path class="oqab8fbhm"/></g>`,
		"fallback": "nodo:parental-control",
	});
}

export default Component;
