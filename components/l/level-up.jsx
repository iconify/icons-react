import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i_nesabmu.css';
import '../../css/f/f1y79885h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i_nesabmu"/><line x1="12" x2="12" y1="16.5" y2="8"/><path class="f1y79885h"/></g>`,
		"fallback": "nodo:level-up",
	});
}

export default Component;
