import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zp_0elb5l.css';
import '../../css/o/ol8qoup0n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zp_0elb5l"/><path class="ol8qoup0n"/></g>`,
		"fallback": "nodo:coverage",
	});
}

export default Component;
