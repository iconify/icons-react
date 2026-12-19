import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gfn6nnmqt.css';
import '../../css/x/xvuj4yb_m.css';
import '../../css/a/a1ipgvb1k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gfn6nnmqt"/><path class="xvuj4yb_m"/><path class="a1ipgvb1k"/></g>`,
		"fallback": "fmicon:video-time-bulk",
	});
}

export default Component;
