import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/l243hu5kf.css';
import '../../css/d/dgx_m6bgz.css';
import '../../css/f/f71hqkb9o.css';
import '../../css/q/q7u2t7bdr.css';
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
		"content": `<g class="cuyn6tgcc"><path class="l243hu5kf"/><path class="dgx_m6bgz"/><path class="f71hqkb9o"/><path class="q7u2t7bdr"/><path class="f85ykkbjy"/><path class="b7uwofb6q"/><path class="ogkydgbbi"/></g>`,
		"fallback": "fmicon:device-message-outline",
	});
}

export default Component;
