import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zbioyi_2z.css';
import '../../css/g/g7-trzb9h.css';
import '../../css/a/apkiv1b5j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zbioyi_2z"/><path class="g7-trzb9h"/><path class="apkiv1b5j"/></g>`,
		"fallback": "fmicon:notification-bing-bulk",
	});
}

export default Component;
