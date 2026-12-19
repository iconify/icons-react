import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t0tmpr_vg.css';
import '../../css/h/hxd63tb1m.css';
import '../../css/y/ykkzccckc.css';
import '../../css/l/lh1kl-qxn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="t0tmpr_vg"/><path class="hxd63tb1m"/><path class="ykkzccckc"/><path class="lh1kl-qxn"/></g>`,
		"fallback": "fmicon:trade-outline",
	});
}

export default Component;
