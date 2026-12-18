import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/iii8zubgi.css';
import '../../css/y/ys56k67iv.css';
import '../../css/u/ukyjbcb7j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="iii8zubgi"/><circle class="ys56k67iv"/><circle class="ukyjbcb7j"/></g>`,
		"fallback": "nodo:bluetooth-connected",
	});
}

export default Component;
