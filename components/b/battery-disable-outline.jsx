import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zxymiqw1x.css';
import '../../css/v/v8gx07lff.css';
import '../../css/k/kq395kbwt.css';
import '../../css/d/d6a-pqbtv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zxymiqw1x"/><path class="v8gx07lff"/><path class="kq395kbwt"/><path class="d6a-pqbtv"/></g>`,
		"fallback": "fmicon:battery-disable-outline",
	});
}

export default Component;
