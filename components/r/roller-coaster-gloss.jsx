import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ai11txtit.css';
import '../../css/f/f28yf0gtl.css';
import '../../css/p/p6h7xdtof.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ai11txtit wm-k"/><path class="f28yf0gtl wm-k"/><path class="p6h7xdtof wm-s"/></g>`,
		"fallback": "withicons:roller-coaster-gloss",
	});
}

export default Component;
