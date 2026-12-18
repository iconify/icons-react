import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o_j7-3bxt.css';
import '../../css/k/kyxuswb_q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="o_j7-3bxt"/><path class="kyxuswb_q"/></g>`,
		"fallback": "nodo:ai-credits",
	});
}

export default Component;
