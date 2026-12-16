import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/w/wjq8t67ek.css';
import '../../css/u/us133xbpv.css';
import '../../css/l/l4mc5vgnx.css';
import '../../css/o/oontxjbcq.css';
import '../../css/i/ioa_8rbib.css';
import '../../css/k/kxodv8b2z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="wjq8t67ek wm-shadow"/><path class="us133xbpv"/><path class="l4mc5vgnx"/><path class="oontxjbcq"/><path class="ioa_8rbib"/><path class="kxodv8b2z wm-s"/></g>`,
		"fallback": "withicons-retro:watermelon",
	});
}

export default Component;
