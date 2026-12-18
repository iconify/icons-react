import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s77zukbyb.css';
import '../../css/l/lqd3fwu8j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="s77zukbyb"/><path class="lqd3fwu8j"/></g>`,
		"fallback": "nodo:tin-can",
	});
}

export default Component;
