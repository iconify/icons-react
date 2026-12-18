import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qai1sbbxm.css';
import '../../css/i/ibipz0b_e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qai1sbbxm"/><path class="ibipz0b_e"/><line x1="12" x2="9.65" y1="12" y2="14.35"/></g>`,
		"fallback": "nodo:utility-knife",
	});
}

export default Component;
