import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tfvu1gbxu.css';
import '../../css/z/zw8c3kkna.css';
import '../../css/z/zp9b_ecay.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tfvu1gbxu"/><path class="zw8c3kkna"/><rect class="zp9b_ecay"/></g>`,
		"fallback": "nodo:barn",
	});
}

export default Component;
