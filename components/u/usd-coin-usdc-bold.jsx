import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zi_rh1bfc.css';
import '../../css/m/m8uw2nc-d.css';
import '../../css/n/n63c5xb6v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zi_rh1bfc"/><path class="m8uw2nc-d"/><path class="n63c5xb6v"/></g>`,
		"fallback": "fmicon:usd-coin-usdc-bold",
	});
}

export default Component;
