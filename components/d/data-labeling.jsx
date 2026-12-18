import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c2fmr624q.css';
import '../../css/h/h0zhr4b7v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c2fmr624q"/><circle class="h0zhr4b7v"/><line x1="6.5" x2="11" y1="12" y2="12"/></g>`,
		"fallback": "nodo:data-labeling",
	});
}

export default Component;
