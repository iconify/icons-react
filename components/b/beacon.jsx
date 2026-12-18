import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f246mhb9o.css';
import '../../css/e/e1olh6bdo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f246mhb9o"/><path class="e1olh6bdo"/></g>`,
		"fallback": "nodo:beacon",
	});
}

export default Component;
