import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w8r3s9m0q.css';
import '../../css/t/t4py-acdz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w8r3s9m0q"/><line x1="13.5" x2="20.5" y1="7" y2="7"/><path class="t4py-acdz"/></g>`,
		"fallback": "nodo:math-operations",
	});
}

export default Component;
