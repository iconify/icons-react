import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/px1wwx97x.css';
import '../../css/b/brc2og-ws.css';
import '../../css/h/hzzdobckl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="px1wwx97x"/><path class="brc2og-ws"/><path class="hzzdobckl"/></g>`,
		"fallback": "fmicon:align-bottom-outline",
	});
}

export default Component;
