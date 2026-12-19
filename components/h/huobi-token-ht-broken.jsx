import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/l/lpuehppir.css';
import '../../css/r/r5nagx7xo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="lpuehppir"/><path class="r5nagx7xo"/></g>`,
		"fallback": "fmicon:huobi-token-ht-broken",
	});
}

export default Component;
