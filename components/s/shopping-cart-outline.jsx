import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/ypfkf1v_x.css';
import '../../css/t/trht72bzi.css';
import '../../css/g/gjkue2btq.css';
import '../../css/w/wkqr8-b-e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ypfkf1v_x"/><path class="trht72bzi"/><path class="gjkue2btq"/><path class="wkqr8-b-e"/></g>`,
		"fallback": "fmicon:shopping-cart-outline",
	});
}

export default Component;
