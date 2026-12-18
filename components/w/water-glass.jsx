import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yvxw7hbfv.css';
import '../../css/j/j8cb2k5wm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yvxw7hbfv"/><path class="j8cb2k5wm"/></g>`,
		"fallback": "nodo:water-glass",
	});
}

export default Component;
