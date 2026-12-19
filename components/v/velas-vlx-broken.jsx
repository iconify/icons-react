import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/a/ac81-_bbg.css';
import '../../css/x/x0fxo-bbq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ac81-_bbg"/><path class="x0fxo-bbq"/></g>`,
		"fallback": "fmicon:velas-vlx-broken",
	});
}

export default Component;
