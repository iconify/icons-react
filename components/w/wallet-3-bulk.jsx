import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wi8h1zbdu.css';
import '../../css/r/r_c80tb0d.css';
import '../../css/q/qgwaaqqva.css';
import '../../css/k/kcgar2bmj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wi8h1zbdu"/><path class="r_c80tb0d"/><path class="qgwaaqqva"/><path class="kcgar2bmj"/></g>`,
		"fallback": "fmicon:wallet-3-bulk",
	});
}

export default Component;
