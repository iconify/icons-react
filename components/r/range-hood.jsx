import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q7pna5tqj.css';
import '../../css/i/ifq16q3rl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q7pna5tqj"/><line x1="3.5" x2="20.5" y1="12.5" y2="12.5"/><path class="ifq16q3rl"/></g>`,
		"fallback": "nodo:range-hood",
	});
}

export default Component;
