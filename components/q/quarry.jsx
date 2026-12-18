import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p-2m6cclx.css';
import '../../css/a/awj8z3cry.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p-2m6cclx"/><line x1="21.25" x2="16.65" y1="11" y2="6.4"/><path class="awj8z3cry"/></g>`,
		"fallback": "nodo:quarry",
	});
}

export default Component;
