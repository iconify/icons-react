import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v_-he28yu.css';
import '../../css/s/sqks6_l1b.css';
import '../../css/d/dlhrvhonc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v_-he28yu"/><line x1="7.73" x2="11.27" y1="11.27" y2="7.73"/><circle class="sqks6_l1b"/><path class="dlhrvhonc"/></g>`,
		"fallback": "nodo:payment-link",
	});
}

export default Component;
