import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vj95qwbgh.css';
import '../../css/q/q3vuh3bpq.css';
import '../../css/q/qz79a0bxq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vj95qwbgh"/><line x1="15" x2="9" y1="9" y2="15"/><circle class="q3vuh3bpq"/><circle class="qz79a0bxq"/></g>`,
		"fallback": "nodo:discount",
	});
}

export default Component;
