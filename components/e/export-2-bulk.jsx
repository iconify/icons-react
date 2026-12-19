import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/akfo59bdc.css';
import '../../css/c/ck611y6rm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="akfo59bdc"/><path class="ck611y6rm"/></g>`,
		"fallback": "fmicon:export-2-bulk",
	});
}

export default Component;
