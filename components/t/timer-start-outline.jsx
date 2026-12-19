import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hlu85ipeu.css';
import '../../css/m/mt_2fh6gf.css';
import '../../css/g/gskxdgb5q.css';
import '../../css/n/ngtkgebfq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hlu85ipeu"/><path class="mt_2fh6gf"/><path class="gskxdgb5q"/><path class="ngtkgebfq"/></g>`,
		"fallback": "fmicon:timer-start-outline",
	});
}

export default Component;
