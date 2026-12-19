import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qww-eqbwc.css';
import '../../css/m/mj_5lrbto.css';
import '../../css/o/o2nimab3e.css';
import '../../css/a/a3u9s1aay.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qww-eqbwc"/><path class="mj_5lrbto"/><path class="o2nimab3e"/><path class="a3u9s1aay"/></g>`,
		"fallback": "fmicon:ftx-token-ftt-bulk",
	});
}

export default Component;
