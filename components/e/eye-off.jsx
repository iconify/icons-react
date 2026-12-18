import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sq1is1blm.css';
import '../../css/v/v86avzbeu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sq1is1blm"/><path class="v86avzbeu"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:eye-off",
	});
}

export default Component;
