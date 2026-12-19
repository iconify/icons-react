import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qww-eqbwc.css';
import '../../css/m/mj_5lrbto.css';
import '../../css/s/sz2bv1biy.css';
import '../../css/x/x0aa7bbgg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qww-eqbwc"/><path class="mj_5lrbto"/><path class="sz2bv1biy"/><path class="x0aa7bbgg"/></g>`,
		"fallback": "fmicon:ftx-token-ftt-bold",
	});
}

export default Component;
