import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h_kqx0bar.css';
import '../../css/c/co8vr-bqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="h_kqx0bar"/><path class="co8vr-bqg"/></g>`,
		"fallback": "fmicon:lifebuoy-bulk",
	});
}

export default Component;
