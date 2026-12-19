import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u2ytl-brp.css';
import '../../css/n/n1wbn8b-q.css';
import '../../css/e/emmf3u0hb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="u2ytl-brp"/><path class="n1wbn8b-q"/><path class="emmf3u0hb"/></g>`,
		"fallback": "fmicon:message-text-2-bulk",
	});
}

export default Component;
