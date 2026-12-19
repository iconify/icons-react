import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m-vzo2bzt.css';
import '../../css/s/s-tg_912v.css';
import '../../css/u/u7w4hybiw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="m-vzo2bzt"/><path class="s-tg_912v"/><path class="u7w4hybiw"/></g>`,
		"fallback": "fmicon:call-slash-outline",
	});
}

export default Component;
