import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rs3tgdbjo.css';
import '../../css/m/mu47y1bqu.css';
import '../../css/p/p1e-r2bza.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="rs3tgdbjo"/><path class="mu47y1bqu"/><path class="p1e-r2bza"/></g>`,
		"fallback": "fmicon:backward-item-bulk",
	});
}

export default Component;
