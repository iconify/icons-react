import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hjgg69q2h.css';
import '../../css/l/lv-zdcc0a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hjgg69q2h"/><path class="lv-zdcc0a"/></g>`,
		"fallback": "fmicon:moon-bulk",
	});
}

export default Component;
