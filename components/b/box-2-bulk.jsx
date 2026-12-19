import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r65yp476s.css';
import '../../css/g/g9tl8abyn.css';
import '../../css/x/xpmrd-33b.css';
import '../../css/w/wp5c35bgf.css';
import '../../css/q/qyzi0_f-z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="r65yp476s"/><path class="g9tl8abyn"/><path class="xpmrd-33b"/><path class="wp5c35bgf"/><path class="qyzi0_f-z"/></g>`,
		"fallback": "fmicon:box-2-bulk",
	});
}

export default Component;
