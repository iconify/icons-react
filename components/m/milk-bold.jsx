import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u9_ed4b8o.css';
import '../../css/d/dobzszbmk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="u9_ed4b8o"/><path class="dobzszbmk"/></g>`,
		"fallback": "fmicon:milk-bold",
	});
}

export default Component;
