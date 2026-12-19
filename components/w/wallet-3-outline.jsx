import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kcgar2bmj.css';
import '../../css/c/cpcnp2b9c.css';
import '../../css/q/qjjdblbts.css';
import '../../css/h/hre1_1b1a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="kcgar2bmj"/><path class="cpcnp2b9c"/><path class="qjjdblbts"/><path class="hre1_1b1a"/></g>`,
		"fallback": "fmicon:wallet-3-outline",
	});
}

export default Component;
