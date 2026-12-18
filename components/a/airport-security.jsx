import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o2u1dcxcm.css';
import '../../css/u/unmjjutjp.css';
import '../../css/v/vzeumxbqr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="o2u1dcxcm"/><circle class="unmjjutjp"/><path class="vzeumxbqr"/></g>`,
		"fallback": "nodo:airport-security",
	});
}

export default Component;
