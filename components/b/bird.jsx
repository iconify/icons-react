import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u8lwpe52c.css';
import '../../css/o/o0vbl7beb.css';
import '../../css/w/w2y3l21tj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u8lwpe52c"/><circle class="o0vbl7beb"/><path class="w2y3l21tj"/></g>`,
		"fallback": "nodo:bird",
	});
}

export default Component;
