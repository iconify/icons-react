import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dcxnzmcae.css';
import '../../css/j/jea47acsq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="dcxnzmcae"/><path class="jea47acsq"/></g>`,
		"fallback": "nodo:treadmill",
	});
}

export default Component;
