import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/do2q2nahy.css';
import '../../css/t/t2r0b55bv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="do2q2nahy"/><line x1="7" x2="14" y1="6.5" y2="6.5"/><path class="t2r0b55bv"/></g>`,
		"fallback": "nodo:socks",
	});
}

export default Component;
