import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xnccu83zx.css';
import '../../css/q/q95jgzq_j.css';
import '../../css/q/qghk55nvb.css';
import '../../css/a/ackhehbmu.css';
import '../../css/q/qyzi0_f-z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xnccu83zx"/><path class="q95jgzq_j"/><path class="qghk55nvb"/><path class="ackhehbmu"/><path class="qyzi0_f-z"/></g>`,
		"fallback": "fmicon:box-2-bold",
	});
}

export default Component;
