import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/ua4bwub0m.css';
import '../../css/s/szffryn5b.css';
import '../../css/q/qs259nb6u.css';
import '../../css/c/c-6pe8beo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ua4bwub0m"/><path class="szffryn5b"/><path class="qs259nb6u"/><path class="c-6pe8beo"/></g>`,
		"fallback": "fmicon:music-play-bulk",
	});
}

export default Component;
