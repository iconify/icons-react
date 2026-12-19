import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jglmb634j.css';
import '../../css/q/q2oe92bfx.css';
import '../../css/i/ims1dfb-q.css';
import '../../css/r/r43ne_64v.css';
import '../../css/s/sxoyl-lct.css';
import '../../css/t/ttf8vwbpq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="jglmb634j"/><path class="q2oe92bfx"/><path class="ims1dfb-q"/><path class="r43ne_64v"/><path class="sxoyl-lct"/><path class="ttf8vwbpq"/></g>`,
		"fallback": "fmicon:finger-scan-bulk",
	});
}

export default Component;
