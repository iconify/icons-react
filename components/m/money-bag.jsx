import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g5u1y30me.css';
import '../../css/z/z0fmyccqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g5u1y30me"/><path class="z0fmyccqg"/></g>`,
		"fallback": "nodo:money-bag",
	});
}

export default Component;
