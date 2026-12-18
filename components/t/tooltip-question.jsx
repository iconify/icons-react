import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f7x5_1bej.css';
import '../../css/x/xf4greboa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f7x5_1bej"/><line x1="7" x2="17" y1="10.5" y2="10.5"/><path class="xf4greboa"/></g>`,
		"fallback": "nodo:tooltip-question",
	});
}

export default Component;
