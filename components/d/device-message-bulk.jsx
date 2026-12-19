import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/ihx2vebka.css';
import '../../css/w/wjinplbks.css';
import '../../css/u/u48279bbe.css';
import '../../css/f/f85ykkbjy.css';
import '../../css/b/b7uwofb6q.css';
import '../../css/o/ogkydgbbi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ihx2vebka"/><path class="wjinplbks"/><path class="u48279bbe"/><path class="f85ykkbjy"/><path class="b7uwofb6q"/><path class="ogkydgbbi"/></g>`,
		"fallback": "fmicon:device-message-bulk",
	});
}

export default Component;
