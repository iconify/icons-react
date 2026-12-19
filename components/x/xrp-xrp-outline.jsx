import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rnsy4fb9g.css';
import '../../css/k/kls1ti94i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="rnsy4fb9g"/><path class="kls1ti94i"/></g>`,
		"fallback": "fmicon:xrp-xrp-outline",
	});
}

export default Component;
