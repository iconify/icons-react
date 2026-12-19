import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/d/drzjarbpz.css';
import '../../css/m/m5cc8tbhk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="drzjarbpz"/><path class="m5cc8tbhk"/></g>`,
		"fallback": "fmicon:html-5-broken",
	});
}

export default Component;
