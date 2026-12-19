import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mrrplrsnq.css';
import '../../css/f/fl6e9jbjc.css';
import '../../css/a/agbujlbhd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mrrplrsnq"/><path class="fl6e9jbjc"/><path class="agbujlbhd"/></g>`,
		"fallback": "fmicon:forward-5-seconds-outline",
	});
}

export default Component;
