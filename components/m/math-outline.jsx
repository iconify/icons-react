import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x028sse9a.css';
import '../../css/g/gljbt95ee.css';
import '../../css/u/ufr3g_hkt.css';
import '../../css/t/t5hwftb9v.css';
import '../../css/q/qygex_pic.css';
import '../../css/y/y5ewj8bsl.css';
import '../../css/v/voase1bqp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="x028sse9a"/><path class="gljbt95ee"/><path class="ufr3g_hkt"/><path class="t5hwftb9v"/><path class="qygex_pic"/><path class="y5ewj8bsl"/><path class="voase1bqp"/></g>`,
		"fallback": "fmicon:math-outline",
	});
}

export default Component;
