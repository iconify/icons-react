import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qdc4etj7s.css';
import '../../css/a/a9cts-2ro.css';
import '../../css/z/zhbrk5b8c.css';
import '../../css/m/mbbgrybse.css';
import '../../css/x/x_rldrgdk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qdc4etj7s"/><path class="a9cts-2ro"/><path class="zhbrk5b8c"/><path class="mbbgrybse"/><path class="a9cts-2ro"/><path class="x_rldrgdk"/></g>`,
		"fallback": "kineticons:soap-duotone",
	});
}

export default Component;
