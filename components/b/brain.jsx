import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hhwr3x3gm.css';
import '../../css/u/u294s3_yz.css';
import '../../css/x/xyoa0cx9l.css';
import '../../css/g/gxyeshsqf.css';
import '../../css/p/p8mxsp04z.css';
import '../../css/h/h5hal3bfr.css';
import '../../css/i/iot1csbdy.css';
import '../../css/e/e2xb6zbfy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="hhwr3x3gm"/><path class="u294s3_yz"/><path class="xyoa0cx9l"/><path class="gxyeshsqf"/><path class="p8mxsp04z"/><path class="h5hal3bfr"/><path class="iot1csbdy"/><path class="e2xb6zbfy"/></g>`,
		"fallback": "kineticons:brain",
	});
}

export default Component;
