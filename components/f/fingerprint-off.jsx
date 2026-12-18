import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p2rp2vbyi.css';
import '../../css/p/psub12byn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p2rp2vbyi"/><path class="psub12byn"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:fingerprint-off",
	});
}

export default Component;
