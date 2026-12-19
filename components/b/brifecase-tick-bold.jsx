import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h5y681grg.css';
import '../../css/k/k1-r6wpkh.css';
import '../../css/x/xhlexxb8m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="h5y681grg"/><path class="k1-r6wpkh"/><path class="xhlexxb8m"/></g>`,
		"fallback": "fmicon:brifecase-tick-bold",
	});
}

export default Component;
