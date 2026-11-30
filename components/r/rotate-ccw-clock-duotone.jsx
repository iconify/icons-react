import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/r8bkt9a7e.css';
import '../../css/e/e08wmbcks.css';
import '../../css/j/jfsq2-bim.css';
import '../../css/e/ej-r0f01k.css';
import '../../css/y/yyswytbkd.css';
import '../../css/b/b_dv65b8k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="r8bkt9a7e"/><path class="e08wmbcks"/><path class="jfsq2-bim"/><path class="ej-r0f01k"/><path class="yyswytbkd"/><path class="b_dv65b8k"/></g>`,
		"fallback": "kineticons:rotate-ccw-clock-duotone",
	});
}

export default Component;
