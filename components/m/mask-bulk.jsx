import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/en8pt7b3l.css';
import '../../css/s/sy4nzbc-m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="en8pt7b3l"/><path class="sy4nzbc-m"/></g>`,
		"fallback": "fmicon:mask-bulk",
	});
}

export default Component;
