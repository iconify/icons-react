import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/u/u9jbt0_9p.css';
import '../../css/b/b187fnbnn.css';
import '../../css/o/oy5wtnbkc.css';
import '../../css/e/e-m1i5bgg.css';
import '../../css/x/x64w0obso.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="u9jbt0_9p wm-k"/><path class="b187fnbnn wm-a"/><path class="oy5wtnbkc wm-shadow"/><path class="e-m1i5bgg wm-k"/><path class="wm-a x64w0obso"/></g>`,
		"fallback": "withicons:square-split-horizontal-engrave",
	});
}

export default Component;
