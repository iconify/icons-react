import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/ylrek2b8q.css';
import '../../css/f/fq75y8lks.css';
import '../../css/n/ndfyr0bot.css';
import '../../css/t/t-h46qddp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ylrek2b8q"/><path class="fq75y8lks"/><path class="ndfyr0bot"/><path class="t-h46qddp"/></g>`,
		"fallback": "fmicon:music-outline",
	});
}

export default Component;
