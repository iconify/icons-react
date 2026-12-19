import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qb_vay_2b.css';
import '../../css/r/rs672ibty.css';
import '../../css/x/x1lp9172r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qb_vay_2b"/><path class="rs672ibty"/><path class="x1lp9172r"/></g>`,
		"fallback": "fmicon:hex-hex-outline",
	});
}

export default Component;
