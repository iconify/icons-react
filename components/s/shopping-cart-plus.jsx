import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/on07c_b4u.css';
import '../../css/d/dp-rf9bod.css';
import '../../css/w/wu65xvbhm.css';
import '../../css/v/vvden3jvl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="on07c_b4u"/><path class="dp-rf9bod"/><path class="wu65xvbhm"/><path class="vvden3jvl"/></g>`,
		"fallback": "kubai-line:shopping-cart-plus",
	});
}

export default Component;
