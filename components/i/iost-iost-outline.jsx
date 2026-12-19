import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/v6edq-d5m.css';
import '../../css/q/q80p67s4r.css';
import '../../css/b/bse55fb1c.css';
import '../../css/t/t2c73dsvm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="v6edq-d5m"/><path class="q80p67s4r"/><path class="bse55fb1c"/><path class="t2c73dsvm"/></g>`,
		"fallback": "fmicon:iost-iost-outline",
	});
}

export default Component;
