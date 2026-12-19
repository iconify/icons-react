import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kstlgz3qe.css';
import '../../css/t/td5ewqg1k.css';
import '../../css/u/uy-jhgb-d.css';
import '../../css/m/muh2glplc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="kstlgz3qe"/><path class="td5ewqg1k"/><path class="uy-jhgb-d"/><path class="muh2glplc"/></g>`,
		"fallback": "fmicon:wanchain-wan-outline",
	});
}

export default Component;
