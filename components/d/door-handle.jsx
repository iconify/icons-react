import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z7rj4dmbp.css';
import '../../css/d/didspebvs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="z7rj4dmbp"/><path class="didspebvs"/><line x1="7.5" x2="7.5" y1="14.75" y2="17"/></g>`,
		"fallback": "nodo:door-handle",
	});
}

export default Component;
