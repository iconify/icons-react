import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/owd6-_b3t.css';
import '../../css/j/jcgb-nb5n.css';
import '../../css/b/bm8bpabbq.css';
import '../../css/c/c6pepabsq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="owd6-_b3t"/><path class="jcgb-nb5n"/><path class="bm8bpabbq"/><path class="c6pepabsq"/></g>`,
		"fallback": "fmicon:sms-tracking-outline",
	});
}

export default Component;
