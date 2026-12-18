import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l8e3kk8rr.css';
import '../../css/k/kejwffbfv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="l8e3kk8rr"/><path class="kejwffbfv"/></g>`,
		"fallback": "nodo:thumbs-up",
	});
}

export default Component;
