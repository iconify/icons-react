import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m3vh8ccqh.css';
import '../../css/b/beqsu9rsp.css';
import '../../css/o/oyqqr-bww.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="m3vh8ccqh"/><path class="beqsu9rsp"/><path class="oyqqr-bww"/></g>`,
		"fallback": "fmicon:brifecase-timer-bulk",
	});
}

export default Component;
