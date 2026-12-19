import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z4fq6bk8o.css';
import '../../css/q/q6lv0ebje.css';
import '../../css/z/z5noj8gbb.css';
import '../../css/c/cir84wb_f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="z4fq6bk8o"/><path class="q6lv0ebje"/><path class="z5noj8gbb"/><path class="cir84wb_f"/></g>`,
		"fallback": "fmicon:lock-slash-outline",
	});
}

export default Component;
