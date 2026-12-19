import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zv3smuhsk.css';
import '../../css/o/o89dyubkw.css';
import '../../css/e/eoxse0buv.css';
import '../../css/a/azxhc65tg.css';
import '../../css/a/a1k7d7b5r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zv3smuhsk"/><path class="o89dyubkw"/><path class="eoxse0buv"/><path class="azxhc65tg"/><path class="a1k7d7b5r"/></g>`,
		"fallback": "fmicon:ticket-2-outline",
	});
}

export default Component;
