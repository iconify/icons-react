import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u6htqnbve.css';
import '../../css/q/qyw3g01ub.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u6htqnbve"/><path class="qyw3g01ub"/></g>`,
		"fallback": "nodo:arrow-loop-left",
	});
}

export default Component;
