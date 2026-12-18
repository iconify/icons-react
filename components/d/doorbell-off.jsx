import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/farhk0cgn.css';
import '../../css/f/f5rn9mbuc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="farhk0cgn"/><path class="f5rn9mbuc"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:doorbell-off",
	});
}

export default Component;
