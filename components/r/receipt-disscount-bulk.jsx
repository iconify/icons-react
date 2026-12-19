import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dmv0iab5b.css';
import '../../css/e/e-k-tnwgo.css';
import '../../css/t/tv1-mybhi.css';
import '../../css/h/hpn4uj4yz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="dmv0iab5b"/><path class="e-k-tnwgo"/><path class="tv1-mybhi"/><path class="hpn4uj4yz"/></g>`,
		"fallback": "fmicon:receipt-disscount-bulk",
	});
}

export default Component;
