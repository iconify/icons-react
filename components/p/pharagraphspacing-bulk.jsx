import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r4lcodbav.css';
import '../../css/c/cmjzm9yqp.css';
import '../../css/g/gkdn2dbmx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="r4lcodbav"/><path class="cmjzm9yqp"/><path class="gkdn2dbmx"/></g>`,
		"fallback": "fmicon:pharagraphspacing-bulk",
	});
}

export default Component;
