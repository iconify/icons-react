import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/w61-dsbcp.css';
import '../../css/r/rc52uwakv.css';
import '../../css/d/dv9snsbmj.css';
import '../../css/j/j0y4mjbuk.css';
import '../../css/x/xfrpq3asv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="w61-dsbcp"/><path class="rc52uwakv"/><path class="dv9snsbmj"/><path class="j0y4mjbuk"/><path class="xfrpq3asv"/></g>`,
		"fallback": "fmicon:weight-essetional-outline",
	});
}

export default Component;
