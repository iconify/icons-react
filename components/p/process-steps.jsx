import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o0eio4h4d.css';
import '../../css/n/n7_2fibtm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="o0eio4h4d"/><path class="n7_2fibtm"/></g>`,
		"fallback": "nodo:process-steps",
	});
}

export default Component;
