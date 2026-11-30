import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vht1zkbzq.css';
import '../../css/t/taeuawbij.css';
import '../../css/y/y3g1rbdtn.css';
import '../../css/g/g9gz2pb1i.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path transform="translate(-.664 -.664)scale(1.083)" class="vht1zkbzq"/><path transform="translate(-.664 -.664)scale(1.083)" class="taeuawbij"/><path transform="translate(-.664 -.664)scale(1.083)" class="y3g1rbdtn"/><path transform="translate(-.664 -.664)scale(1.083)" class="g9gz2pb1i"/></g>`,
		"fallback": "kubai-duotone:shopping-cart-plus",
	});
}

export default Component;
