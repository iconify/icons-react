import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vevbb4xdo.css';
import '../../css/p/pa0bgj-em.css';
import '../../css/e/e7q50vbsx.css';
import '../../css/s/s10_f2bqs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vevbb4xdo"/><path class="pa0bgj-em"/><path class="e7q50vbsx"/><path class="s10_f2bqs"/></g>`,
		"fallback": "fmicon:trade-bold",
	});
}

export default Component;
